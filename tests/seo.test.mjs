import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import dogs from "../json/dogs.json" with { type: "json" };
import puppies from "../json/puppies.json" with { type: "json" };

// Use Node's TypeScript support with the same root alias as Next.
registerHooks({
    resolve(specifier, context, next) {
        return next(specifier.startsWith("@/")
            ? new URL("../" + specifier.slice(2) + ".ts", import.meta.url).href
            : specifier, context);
    },
});
const { SEO } = await import("../helpers/seo.ts");
const { pages, site } = await import("../libs/seo.ts");
const pets = [...dogs.male, ...dogs.females, ...puppies];
const origin = "https://kennel.test";
Object.assign(process.env, {
    VERCEL_PROJECT_PRODUCTION_URL: "", VERCEL_URL: "",
    NODE_ENV: "production", SITE_ENV: "production", VERCEL_ENV: "", NEXT_PUBLIC_SITE_URL: origin,
});

test("production requires a public HTTPS origin", () => {
    assert.equal(SEO.origin(" HTTPS://KENNEL.TEST:443/ "), origin);
    assert.equal(SEO.origin("", false), "http://localhost:3000");
    for (const bad of ["", "http://kennel.test", "https://localhost", "https://127.0.0.1",
        "https://a:b@kennel.test", origin + "/path", origin + "?x", "invalid"]) {
        assert.throws(() => SEO.origin(bad), /NEXT_PUBLIC_SITE_URL/);
    }
});

test("local builds allow a missing origin while deployments require one", (t) => {
    const { SITE_ENV, VERCEL_ENV, NEXT_PUBLIC_SITE_URL } = process.env;
    t.after(() => Object.assign(process.env, { SITE_ENV, VERCEL_ENV, NEXT_PUBLIC_SITE_URL }));
    Object.assign(process.env, { SITE_ENV: "", VERCEL_ENV: "", NEXT_PUBLIC_SITE_URL: "" });
    assert.equal(SEO.root().metadataBase.origin, "http://localhost:3000");
    assert.equal(SEO.page("home").robots.index, false);
    assert.throws(() => SEO.origin("invalid"), /NEXT_PUBLIC_SITE_URL/);
    process.env.VERCEL_ENV = "production";
    assert.throws(() => SEO.root(), /NEXT_PUBLIC_SITE_URL/);
});

test("Vercel uses a stable canonical origin for production and preview", (t) => {
    const { SITE_ENV, VERCEL_ENV, NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL } = process.env;
    t.after(() => Object.assign(process.env, {
        SITE_ENV, VERCEL_ENV, NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL,
    }));
    Object.assign(process.env, {
        SITE_ENV: "", VERCEL_ENV: "production", NEXT_PUBLIC_SITE_URL: " ",
        VERCEL_PROJECT_PRODUCTION_URL: "kennel.test", VERCEL_URL: "deployment.vercel.app",
    });
    assert.equal(SEO.root().metadataBase.origin, origin);
    assert.equal(SEO.robots().sitemap, origin + "/sitemap.xml");
    process.env.VERCEL_ENV = "preview";
    assert.equal(SEO.canonical("/dogs"), origin + "/dogs");
    assert.equal(SEO.page("home").robots.index, false);
    assert.deepEqual(SEO.sitemap(pets), []);
    process.env.VERCEL_PROJECT_PRODUCTION_URL = "";
    assert.equal(SEO.origin(), "https://deployment.vercel.app");
    process.env.NEXT_PUBLIC_SITE_URL = "https://custom.test";
    assert.equal(SEO.origin(), "https://custom.test");
    process.env.NEXT_PUBLIC_SITE_URL = "https://custom.test/path";
    assert.throws(() => SEO.origin(), /NEXT_PUBLIC_SITE_URL/);
});

test("canonical paths ignore filters and cannot replace the origin", () => {
    for (const path of ["/dogs//?subcategory=M%C3%A2les&category=Chiens", "dogs#top", "/dogs?utm_source=x"]) {
        assert.equal(SEO.canonical(path), origin + "/dogs");
    }
    assert.equal(SEO.canonical("/élevage"), origin + "/%C3%A9levage");
    assert.equal(SEO.canonical("/%C3%A9levage"), SEO.canonical("/élevage"));
    assert.equal(new URL(SEO.canonical("//other.test/foo")).origin, origin);
});

test("default metadata, title composition and verification", () => {
    assert.equal(SEO.title(site.business.name.toUpperCase()), site.business.name.toUpperCase());
    const data = SEO.metadata({ ...pages.contact, title: "", description: " " });
    assert.equal(data.description, pages.home.description);
    assert.equal(data.title, SEO.page("home").title);
    assert.ok(existsSync(new URL("../public" + site.image.url, import.meta.url)));
    process.env.GOOGLE_SITE_VERIFICATION = "  ";
    process.env.BING_SITE_VERIFICATION = "placeholder";
    assert.equal(JSON.stringify(SEO.root().verification), "{}");
    process.env.GOOGLE_SITE_VERIFICATION = " verified-token ";
    assert.equal(SEO.root().verification.google, "verified-token");
});

test("all published profiles have unique metadata, valid images and breadcrumbs", () => {
    const records = pets.map(pet => SEO.profile(pet));
    for (const field of ["title", "description", "path"]) {
        assert.equal(new Set(records.map(r => r[field])).size, pets.length);
    }
    for (const page of records) {
        const data = SEO.metadata(page);
        assert.equal(data.title.match(/de la fortune de magie/gi).length, 1);
        assert.equal(data.openGraph.url, origin + page.path);
        assert.equal(data.twitter.images[0].url, page.pet.images[0] || origin + site.image.url);
        const graph = SEO.graph(page)["@graph"];
        assert.equal(graph[2].mainEntity["@type"], "Thing");
        assert.deepEqual(graph[3].itemListElement.map(item => item.item), [origin + "/", origin + "/dogs", origin + page.path]);
        assert.doesNotMatch(data.description, /undefined|null|disponible/i);
    }
    assert.match(SEO.profile(puppies[0]).title, /Chiot/);
});

test("optional properties and safe JSON-LD serialization", () => {
    const graph = SEO.graph(SEO.profile({ ...dogs.male[0], images: [], name: "</script><script>" }));
    const html = SEO.serializeJsonLd(graph);
    assert.ok(!html.includes("<"));
    const nodes = JSON.parse(html)["@graph"];
    assert.equal(nodes[2].mainEntity.name, "</script><script>");
    assert.ok(!("image" in nodes[2].mainEntity));
    assert.ok(!("address" in nodes[0]));
    assert.equal(nodes[1].publisher["@id"], nodes[0]["@id"]);
});

test("indexable canonicals, sitemap and environment safeguards agree", () => {
    const urls = SEO.sitemap(pets).map(entry => entry.url);
    assert.equal(urls.length, pets.length + 3);
    assert.equal(SEO.robots().sitemap, origin + "/sitemap.xml");
    assert.deepEqual(SEO.page("documents").robots, { index: false, follow: true });
    assert.ok(!urls.includes(origin + "/documents"));
    assert.deepEqual(SEO.graph(pages.dogs, pets)["@graph"][2].mainEntity.itemListElement.map(item => item.url), urls.slice(3));
    for (const [mode, env, vercel] of [["development", "production", ""], ["production", "staging", ""],
        ["production", "production", "preview"], ["production", "", ""]]) {
        Object.assign(process.env, { NODE_ENV: mode, SITE_ENV: env, VERCEL_ENV: vercel });
        assert.equal(SEO.page("home").robots.index, false);
        assert.deepEqual(SEO.sitemap(pets), []);
        assert.equal(SEO.robots().rules.disallow, "/");
    }
});
