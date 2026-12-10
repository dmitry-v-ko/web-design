# Intent: web-design

Status: `accepted`
Author: team lead agent, from the owner's decisions
Decision owner: repository owner (approved by voice on 2026-12-10)
Related artifacts: `README.md` (installed design skills and how to choose them), `AGENTS.md` (rules for parallel work)

## Problem

Design methods for agents (extracting a design system, choosing a visual direction, redesign, generating references and creatives) are tried ad hoc. There is no single place where a method is tested, written down with a proof of what it produces, and then handed to the places that use it.

Why this repository exists: a workbench for testing and developing design methods with agents.

## Proposed result

Every design method tried here ends as a written skill with an example result. Methods that work leave the workbench:

- into the skill warehouse, GxG Skills Repo;
- into the production modules that use them: the landing page generator (GxG-landings-engine) and the ad creatives service.

## Affected users and systems

- The owner, who chooses which methods are kept.
- Agents that run design tasks in this repository.
- GxG Skills Repo, GxG-landings-engine and the ad creatives service, which receive working methods.

## Constraints and open questions

- Follow `AGENTS.md`: named design-system variants live in their own folders; shared files change only locally.
- This repository is not a production module; production code lives in the receiving repositories.

Open questions:

- Which repository is the ad creatives service; it is not in the fleet's repository list yet.
- What counts as "working" before a method is moved out: the owner's pick, or a measured result.

## Acceptance criteria

- Every method in this repository is written as a skill, and each skill has an example result next to it.
- Every working method has been moved into GxG Skills Repo and into the production module that uses it (landing page generator or ad creatives service).

## Boundaries

- Allowed paths or components: this repository's skills, design systems, research and example results.
- Do not change: GxG Skills Repo, GxG-landings-engine or the ad creatives service, except through their own tasks.

## Risk and approval

Low: a workbench with no deployment. Moving a method into a production module is a change in that repository and goes through its own review.

## Verification

For each method: a skill file and an example result exist here. For each working method: a link to its copy in GxG Skills Repo and to its use in the receiving production module.
