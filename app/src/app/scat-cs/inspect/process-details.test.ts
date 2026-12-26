// SPDX-FileCopyrightText: LXCat team
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { describe, expect, test } from "bun:test";
import { DenormalizedProcess } from "../denormalized-process";
import { hasProcessDetails, parameterEntries } from "./process-details";

const info = (
  over: Partial<DenormalizedProcess["info"]>,
): DenormalizedProcess["info"] => over as DenormalizedProcess["info"];

describe("parameterEntries", () => {
  test("is empty without parameters", () => {
    expect(parameterEntries(info({}))).toEqual([]);
    expect(parameterEntries(info({ parameters: {} }))).toEqual([]);
  });

  test("lists the mass ratio", () => {
    expect(
      parameterEntries(info({ parameters: { massRatio: 0.5 } })),
    ).toEqual(["m/M = 0.5"]);
  });

  test("lists the statistical weight ratio", () => {
    expect(
      parameterEntries(info({ parameters: { statisticalWeightRatio: 2 } })),
    ).toEqual(["g1/g0 = 2"]);
  });

  test("lists both ratios", () => {
    expect(
      parameterEntries(
        info({ parameters: { massRatio: 0.5, statisticalWeightRatio: 2 } }),
      ),
    ).toEqual(["m/M = 0.5", "g1/g0 = 2"]);
  });
});

describe("hasProcessDetails", () => {
  test("is false without comments and parameters", () => {
    expect(hasProcessDetails(info({}))).toBe(false);
    expect(hasProcessDetails(info({ comments: [] }))).toBe(false);
    expect(hasProcessDetails(info({ parameters: {} }))).toBe(false);
  });

  test("is true with only comments", () => {
    expect(hasProcessDetails(info({ comments: ["a comment"] }))).toBe(true);
  });

  test("is true with only a mass ratio", () => {
    expect(
      hasProcessDetails(info({ parameters: { massRatio: 0.5 } })),
    ).toBe(true);
  });

  test("is true with only a statistical weight ratio", () => {
    expect(
      hasProcessDetails(info({ parameters: { statisticalWeightRatio: 2 } })),
    ).toBe(true);
  });
});
