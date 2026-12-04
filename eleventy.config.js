
const Image = require("@11ty/eleventy-img");
const yaml = require("js-yaml");

module.exports = function(eleventyConfig) {

  // Enable YAML data files
  eleventyConfig.addDataExtension("yml", contents => {
    return yaml.load(contents);
  });

  eleventyConfig.addDataExtension("yaml", contents => {
    return yaml.load(contents);
  });

  // Image shortcode
  eleventyConfig.addShortcode("image", async function(src, alt, sizes) {

    let metadata = await Image(src, {
      widths: [300, 600, 900],
      formats: ["png", "jpeg"]
    });

    let imageAttributes = {
      alt,
      sizes,
      loading: "lazy",
      decoding: "async",
    };

    return Image.generateHTML(metadata, imageAttributes);
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    }
  };
};
