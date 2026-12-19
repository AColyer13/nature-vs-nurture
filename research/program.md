# Program

Status: DRAFT / BLOCKED

This file is human-owned and read-only for agents. The migration initialized the template and then froze it. No experiment may run, and `research/lab/train.py` may not be edited, until a human replaces every UNCONFIGURED field below and records approval.

## Objective

UNCONFIGURED. The human must state the question the experiment is allowed to test.

## Metric

UNCONFIGURED. The human must name the single harness metric. Do not invent a score, baseline, or benchmark.

## Dataset

UNCONFIGURED. The human must name the dataset and where the immutable copy lives. This migration did not download data into `research/raw/`.

## Harness

The evaluation harness is `research/lab/prepare.py`. It is human-owned and immutable. The current file is a fail-closed UNCONFIGURED placeholder. An experiment must not replace it.

## Time budget

UNCONFIGURED. The human must set the maximum wall time for one `train.py` execution.

## Memory budget

UNCONFIGURED. The human must set the maximum memory in GB. The ledger column is `memory_gb`.

## Approval

BLOCKED. Approval requires the human to set objective, metric, dataset, harness behavior, time budget, and memory budget in this file. A missing field stays BLOCKED. Agents do not infer approval from chat, from the wiki, or from the legacy findings ledger.
