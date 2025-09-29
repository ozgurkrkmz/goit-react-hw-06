import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { nanoid } from 'nanoid';
import styles from './ContactForm.module.css';

const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Too short!')
    .max(30, 'Too long!')
    .required('Required'),
  number: Yup.string()
    .matches(/^[0-9]+$/, 'Must be digits only')
    .min(6, 'Too short!')
    .max(15, 'Too long!')
    .required('Required'),
});

const ContactForm = ({ addContact, contacts }) => {
  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      validationSchema={ContactSchema}
      onSubmit={(values, { resetForm, setSubmitting }) => {
        const isDuplicate = contacts.some(
          (c) => c.name.toLowerCase() === values.name.toLowerCase()
        );

        if (isDuplicate) {
          alert(`${values.name} is already in contacts!`);
          setSubmitting(false);
          return;
        }

        const newContact = { id: nanoid(), ...values };
        addContact(newContact);
        resetForm();
      }}
    >
      {({ isSubmitting }) => (
        <Form className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Name</label>
            <Field type="text" name="name" id="name" placeholder="Enter name" />
            <ErrorMessage name="name" component="div" className={styles.error} />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="number">Number</label>
            <Field type="text" name="number" id="number" placeholder="Enter number" />
            <ErrorMessage name="number" component="div" className={styles.error} />
          </div>

          <button type="submit" disabled={isSubmitting} className={styles.submitBtn}>
            Add Contact
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default ContactForm;