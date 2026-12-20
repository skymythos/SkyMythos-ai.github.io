"use client";

import dynamic from "next/dynamic";

export const OperationPage = dynamic(() => import("./openapi-renderer").then((api) => api.OperationPage));
export const OpenAPISchema = dynamic(() => import("./openapi-renderer").then((api) => api.OpenAPISchema));
