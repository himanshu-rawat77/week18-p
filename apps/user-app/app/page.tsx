import Image, { type ImageProps } from "next/image";
import { Button } from "@repo/ui/button";
import styles from "./page.module.css";
import { PrismaClient } from "@repo/db/client";



export default function Home() {
  return (
    <>
    HEllo From User-app
    </>
  );
}
