/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: { extend: { fontFamily: { sans: ["Inter","system-ui","-apple-system","sans-serif"] }, boxShadow: { card:"0 1px 3px 0 rgb(0 0 0/0.06),0 1px 2px -1px rgb(0 0 0/0.06)", "card-md":"0 4px 6px -1px rgb(0 0 0/0.07),0 2px 4px -2px rgb(0 0 0/0.07)" } } },
  plugins: []
}
