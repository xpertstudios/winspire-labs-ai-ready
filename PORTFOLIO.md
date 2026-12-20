# Portfolio management

The homepage Work section and `/portfolio` page share one data source:

`src/data/portfolio.ts`

## Add a project

1. Add a new object to `portfolioProjects`.
2. Choose `browser`, `phone`, or `panel` for the generated visual frame.
3. Set `featured: true` if it should also appear on the homepage.
4. For a real screenshot, place the image in `src/assets`, import it in
   `src/data/portfolio.ts`, and add:

```ts
image: {
  src: importedImage,
  alt: "Clear description of the project screenshot",
},
```

If `image` is omitted, the branded device frame is displayed automatically.
