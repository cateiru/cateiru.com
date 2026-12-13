import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "cateiru-com",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2024-09-23",
    compatibilityFlags: [
      "nodejs_compat",
      "global_fetch_strictly_public",
      "enable_weak_ref",
    ],
    previewUrls: true,
    // 静的アセットのディレクトリは vite build の出力が使われるため、バインディングのみ指定する
    env: {
      ASSETS: bindings.assets(),
    },
    cache: {
      enabled: true,
    },
    domains: ["cateiru.com"],
  }),
});
