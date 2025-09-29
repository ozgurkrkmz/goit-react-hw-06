import React from 'react';
import { IoPerson } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import styles from './Contact.module.css';

const Contact = ({ id, name, number, onDelete }) => {
  return (
    <li className={styles.contactItem}>
      <div className={styles.info}>
        <IoPerson className={styles.icon} />
        <p>{name}</p>
      </div>
      <div className={styles.info}>
        <FaPhoneAlt className={styles.icon} />
        <p>{number}</p>
      </div>
      <button onClick={() => onDelete(id)} className={styles.deleteBtn}>
        Delete
      </button>
    </li>
  );
};

export default Contact;