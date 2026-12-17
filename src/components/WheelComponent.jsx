"use client";

import dynamic from "next/dynamic";

const WheelComponent = dynamic(() => import("./WheelComponentInner"), {
  ssr: false,
  loading: () => <p>Loading wheel...</p>,
});

export default WheelComponent;
