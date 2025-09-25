
import B1 from "@/components/excersice/B1";
import B10 from "@/components/excersice/B10";
import B2 from "@/components/excersice/B2";
import B3 from "@/components/excersice/B3";
import B4 from "@/components/excersice/B4";
import B5 from "@/components/excersice/B5";
import B6 from "@/components/excersice/B6";
import B7 from "@/components/excersice/B7";
import B8 from "@/components/excersice/B8";
import B9 from "@/components/excersice/B9";
import React from "react";
import { View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

;
export default function index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <B1/>
      <B2/>
      <B3/>
      <B4/>
      <B5/>
      <B6/>
      <B7/>
      <B8/>
      <B9/>
      <B10/>
    </SafeAreaView>
  );
}
