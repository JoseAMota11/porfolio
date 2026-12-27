// Where the code of this site is read. A page cannot link to its own commit, so the links
// go to the tag of its version, which never moves once it is published.
const repositoryUrl = "https://github.com/JoseAMota11/porfolio";
const releaseTag = "v2.1.1";

/** Address of a file of this repository, in the published version. */
export const getCodeUrl = (path: string) =>
  `${repositoryUrl}/blob/${releaseTag}/${encodeURI(path)}`;

export const getFileName = (path: string) => path.split("/").at(-1)!;

/** The names of files that are listed together. Two with the same name also say their folder. */
export function getFileNames(paths: string[]) {
  const names = paths.map(getFileName);
  return paths.map((path, index) =>
    names.indexOf(names[index]) === names.lastIndexOf(names[index])
      ? names[index]
      : path.split("/").slice(-2).join("/"),
  );
}
