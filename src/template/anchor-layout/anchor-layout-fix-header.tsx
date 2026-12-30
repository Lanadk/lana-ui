"use client";

import React from "react";
import { AnchorLayoutLib, type AnchorLayoutLibProps } from "@/template/anchor-layout/anchor-layout-lib";

/** @deprecated Use `AnchorLayoutLib`: it has the same props. */
export const AnchorLayoutFixHeader: React.FC<AnchorLayoutLibProps> = (props) => <AnchorLayoutLib {...props} />;
