import{H as o,E as s,a0 as a,a5 as i}from"./base-A2VCvVVp.js";import{b3 as u,a$ as c,u as d}from"./index-PC9LfwUK.js";const r={prefix:Math.floor(Math.random()*1e4),current:0},I=Symbol("elIdInjection"),p=()=>u()?c(I,r):r,l=n=>{const e=p();!o&&e===r&&s("IdInjection",`Looks like you are using server rendering, you must provide a id provider to ensure the hydration process to be succeed
usage: app.provide(ID_INJECTION_KEY, {
  prefix: number,
  current: number,
})`);const t=a();return i(()=>d(n)||`${t.value}-id-${e.prefix}-${e.current++}`)};export{l as a,p as u};
