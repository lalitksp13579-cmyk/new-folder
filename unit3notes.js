// Git -> tool for version or source control
// GitHub -> Git's Server

// const a=7 -> Change 1
// let b=5 -> Change 2
// function (){
//     console.log() -> Change 3
// }

// const a=7 -> Change 1
// let b=5 -> Change 2
//      Erase           -> Change 4
//      or delete function

// State of fle/files are changing with time.

// version or source control:
// Keep a track of how your files are changing over a period of time.

// Three imp question in this :-
// Who 
// When
// What

// Steps to Keep a track:
// 1. Initialize empty git repository (git init).
// 2. Local change (every change done in file jo development ka part na ho.) --> Staged Changed.....
//      .....(those changed which become staged change become final change).
//      git add filepath (single file)
//      git add. (multiple files)
// 3. Comment
//      git commit -m "message"

// Who:
// (validate your identity. (name, email) so that git can keep the record who make change.)
// git config --global user.name "Your name"                
// git config --global user.email "Your email"

//       -->|Remote Screen|-->---
// Push |                       |
//      |                       | Pull
//      | Can                   |          Can 
//      | Pull                  |          Push
// Git |A|                     |B|  Git                   // |a| is box

// Branches in Git
// | O O O O O      | Head
//     |     
// -->  | O O O O |                        // O are commit1 ,2,......

// To check existing branches:
// git branch
// (To create a new branch)  git branch "Branch name"
// git checkout "Branch Name"
// git checkout -b "Branch Name"  (in place of up two command)

// How to merge a branch:
// git branch
// git branch "Branch Name"
// git checkout "Branch Name"
// git add .
// git commit -m "message"
// git push

// Merging of branch:
// git checkout main
// git merge origin/Branch Name
// git push

// Shortcut Method:
// git checkout -b "branch name"
// git add .
// git commit -m "msg"
// git push

// Branch Name Conservation:
// feature -> feat/add-chat-support
// bug -> bug/login-notworking     // not working -> notworking
// test-> test/login


// Difference Between Reset and Revert
// Reset:
// It is used to move the HEAD to a previous commit and remove commit after it.
// Rewrites history
// Not safe for shared repository.
// O-O-O-O-O-O-0 (0 -> Head)
// Code:
// git reset --hard commit_id     
// git push -f          // forceful push

// Revert:
// It is used to undo a commit by creating a new commit.
// Preserve history
// Safe for shared repository
// O-O-O-O-0-O    (after 0 O -> Remove a function add a file) (0 -> Head)
// (before 0 O -> Add a function remove a file)
// It work in reverse way
// Code:
// git revert commit_id
// git commit -m "msg"
// git push