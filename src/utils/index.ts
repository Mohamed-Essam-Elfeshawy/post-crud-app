export const sliceText = (text:string, n:number) => {
  if (text.length > n) {
    return `${text.slice(0, n)}....`;
  } else {
    return text;
  }
};
