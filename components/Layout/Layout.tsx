import React from "react";
import { Header } from "../Header";
import { Footer } from "../Footer";

const Layout = ({
  title,
  content,
  path,
  children,
}: {
  title: string;
  content: string;
  path: string;
  children: any;
}) => {
  return (
    <>
      <Header title={title} content={content} path={path} />
      {children}
      <Footer />
    </>
  );
};

export default Layout;
