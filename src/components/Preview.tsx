import React from "react";
import Markdoc from "@markdoc/markdoc";
import Callout from "../assets/Callout";
import './PathBar.css'

export function Preview({ node }: { node: any | null }) {
  if (!node) return <div className="preview-empty">No content</div>;

  return (
    <div className="preview">
      {Markdoc.renderers.react(node, React, {
        components: { Callout }
      })}
    </div>
  );
}
