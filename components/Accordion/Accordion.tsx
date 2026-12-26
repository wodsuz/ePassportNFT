import React, { useId, useState } from "react";
import styles from "./Accordion.module.scss";

import { Minus } from "../Icons";
import { Plus } from "../Icons";

const Accordion = ({ title, children }: { title: string; children: any }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={styles.Container}>
      <button
        type="button"
        className={styles.Title}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span>{title}</span>
        <span className={styles.Indicator} aria-hidden="true">
          {open ? <Minus /> : <Plus />}
        </span>
      </button>
      <div id={id} hidden={!open} className={styles.Reveal}>
        {open && children}
      </div>
    </div>
  );
};

export default Accordion;
