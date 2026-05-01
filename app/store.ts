export let posts = [
  { id: 1, title: "첫 번째 글입니다" },
];

export function addPost(title: string) {
  posts.push({
    id: Date.now(),
    title,
  });
}