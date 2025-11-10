import { BranchI } from "./interface/branch-interface";
import { CommitI } from "./interface/commit-interface";

export class Branch implements BranchI {
  name: string;
  commit: CommitI | null;
  constructor(name: string, commit: CommitI | null) {
    this.name = name;
    this.commit = commit;
  }
}
