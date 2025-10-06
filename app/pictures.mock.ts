import { faker } from "@faker-js/faker";

const images = [
  "https://cdn.dribbble.com/userupload/41573781/file/original-89073831a35f480c9013acae04c61bf1.png?resize=752x&vertical=center",
  "https://cdn.dribbble.com/userupload/30126437/file/original-9e8c5b8e2a271c2ac352e15bfb6296ca.png?resize=752x&vertical=center",
  "https://cdn.dribbble.com/userupload/18513235/file/original-a47bae366148d2c333ce19c6847ecc72.png?resize=752x&vertical=center",
  "https://cdn.dribbble.com/userupload/18824680/file/original-5f23da1010f8b4aaa29c8c4d4ce0cae1.png?resize=752x&vertical=center",
];

// const data = [...Array(4).keys()].map((_, i) => ({
export const data = images.map((image) => ({
  key: faker.string.uuid(),
  title: faker.music.album(),
  image,
}));

// export type Data = typeof data;
export type ParallaxItemType = (typeof data)[0];
