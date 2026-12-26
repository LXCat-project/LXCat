// SPDX-FileCopyrightText: LXCat team
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { DenormalizedProcess } from "../denormalized-process";

type ProcessInfo = DenormalizedProcess["info"];

/** Whether a process has general comments to show in the row detail view. */
export const hasComments = (info: ProcessInfo): boolean =>
  info.comments !== undefined && info.comments.length > 0;

/**
 * The parameters of a process to show in the row detail view, in the notation
 * of the legacy plaintext export: the mass ratio for elastic and effective
 * processes, the statistical weight ratio for reversible processes.
 */
export const parameterEntries = (info: ProcessInfo): Array<string> => {
  const entries: Array<string> = [];
  if (info.parameters?.massRatio !== undefined) {
    entries.push(`m/M = ${info.parameters.massRatio}`);
  }
  if (info.parameters?.statisticalWeightRatio !== undefined) {
    entries.push(`g1/g0 = ${info.parameters.statisticalWeightRatio}`);
  }
  return entries;
};

/** Whether the row detail view of a process has any content to show. */
export const hasProcessDetails = (info: ProcessInfo): boolean =>
  hasComments(info) || parameterEntries(info).length > 0;
