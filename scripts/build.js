// Builds the app into dist/, the folder that is hosted: the headless page
// (index.html, src/app.ts bundled into index.js), the panel (panel.html,
// src/ui.ts bundled into panel.js) and the response headers (_headers).
// With --serve it rebuilds on change and serves dist/ at
// http://localhost:3100, the app URL of a development app.
import { copyFile, mkdir, rm } from 'node:fs/promises'
import * as esbuild from 'esbuild'

const serve = process.argv.includes('--serve')
const OUT = 'dist'
const PORT = 3100

const copyPages = {
    name: 'copy-pages',
    setup(build) {
        build.onEnd(async (result) => {
            if (result.errors.length) return
            await mkdir(OUT, { recursive: true })
            for (const page of ['index.html', 'panel.html', '_headers']) {
                await copyFile(`src/${page}`, `${OUT}/${page}`)
            }
        })
    },
}

// A fresh dist/ for the hosted build, without the source maps --serve writes
if (!serve) await rm(OUT, { recursive: true, force: true })

const ctx = await esbuild.context({
    entryPoints: { index: 'src/app.ts', panel: 'src/ui.ts' },
    outdir: OUT,
    bundle: true,
    minify: !serve,
    sourcemap: serve,
    target: 'es2020',
    format: 'iife',
    logLevel: 'info',
    plugins: [copyPages],
})

if (serve) {
    await ctx.watch()
    await ctx.serve({ servedir: OUT, port: PORT })
} else {
    await ctx.rebuild()
    await ctx.dispose()
}
