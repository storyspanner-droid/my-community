export function useCommunityWriteValidate() {
  function validate(title: string, content: string): string | null {
    if (!title.trim()) return "제목을 입력해주세요.";
    if (!content.trim()) return "내용을 입력해주세요.";
    return null;
  }

  return { validate };
}
