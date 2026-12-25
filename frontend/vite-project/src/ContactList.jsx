import React from "react";

const ContactList = ({ contacts, onDelete, onEdit }) => {
  return (
    <div className="contact-list">
      <h2>All Contacts</h2>

      <ul>
        {contacts.map((c) => (
          <li key={c._id} className="contact-item">
            <strong>{c.name}</strong>
            <span>{c.phone}</span>
            <span>{c.email}</span>
            <button onClick={() => onEdit(c)}>Edit</button>
            <button onClick={() => onDelete(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactList;
