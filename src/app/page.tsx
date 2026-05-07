"use client";

import Image from "next/image";
import { Flex, Typography, Button } from "antd";

const { Title, Text } = Typography;

export default function Home() {
  return (
    <Flex
      vertical
      align="center"
      justify="center"
      style={{ minHeight: "100vh", background: "#fafafa" }}
    >
      <Flex
        vertical
        align="center"
        justify="space-between"
        style={{
          width: "100%",
          maxWidth: "768px",
          padding: "80px 64px",
          background: "#ffffff",
        }}
      >
        <Image src="/next.svg" alt="Next.js logo" width={100} height={20} priority />
        <Flex vertical align="center" gap={24} style={{ textAlign: "center" }}>
          <Title level={2} style={{ maxWidth: 288, margin: 0, textAlign: "center" }}>
            To get started, edit the page.tsx file.
          </Title>
          <Text style={{ maxWidth: 384, textAlign: "center", color: "#525252" }}>
            Looking for a starting point or more instructions? Head over to{" "}
            <a href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app">
              Templates
            </a>{" "}
            or the{" "}
            <a href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app">
              Learning
            </a>{" "}
            center.
          </Text>
        </Flex>
        <Flex vertical gap={16} style={{ width: "100%" }}>
          <Button
            type="primary"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            style={{ width: "100%" }}
          >
            Deploy Now
          </Button>
          <Button
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            style={{ width: "100%" }}
          >
            Documentation
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}