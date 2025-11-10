import sha1 from "sha1";
import { Git } from "../git";
import { Commit } from "../commit";
import { Branch } from "../branch";
import { Add } from "../add";

test("should return repo name properly", () => {
  const repo = new Git("first-repo");
  expect(repo.name).toEqual("first-repo");
});

test("should create a commit with correct hash and message", () => {
  const commit = new Commit("message", null);
  expect(commit.message).toEqual("message");
  expect(commit.id).toEqual(sha1(commit.message));
});

test("should create branch properly", () => {
  const branch = new Branch("master", null);
  expect(branch.name).toEqual("master");
});

// Branch checkout default
test("should be able checkout default branch", () => {
  const git = new Git();
  const currBranch = git.checkout();
  expect(currBranch.name).toEqual("main");
});
// Should be able to create a new branch on checkout
test("should be able checkout to new branch", () => {
  const git = new Git();
  const currBranch = git.checkout("master");
  expect(currBranch.name).toEqual("master");
  expect(git.checkout("master").name).toEqual("master");
  git.checkout("testing");
  expect(git.checkout("testing").name).toEqual("testing");
});
// Commit history
test("should be able to keep commit history", () => {
  const git = new Git();
  let branch = git.branch;
  const commit = branch.commit;
  const commit1 = new Commit("commit1", commit);
  branch.commit = commit1;
  git.checkout("master");
  branch = git.branch;
  const commit2 = new Commit("commit2", commit1);
  branch.commit = commit2;
  git.checkout("another-master");
  branch = git.branch;
  const commit3 = new Commit("commit3", commit2);
  branch.commit = commit3;
  git.checkout("another-master");
  branch = git.branch;
  expect(branch.commit?.getCommitLog()).toEqual([
    commit3.id,
    commit2.id,
    commit1.id,
  ]);
});

test("should stage a file into db-test", () => {
  const add = new Add(`${__dirname}/db-test.txt`);
  const result = add.stageFile(`${__dirname}/test-file.txt`);
  expect(result).toBeTruthy();
});

test("should not stage a file because it does not exists", () => {
  const add = new Add(`${__dirname}/db-test.txt`);
  const result = add.stageFile(`${__dirname}/test-file.xt`);
  expect(result).toBeFalsy();
});
