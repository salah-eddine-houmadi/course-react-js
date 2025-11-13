import React from "react";

export default function Contact() {
  return (
    <div className="page-card text-center">
      <h1>اتصل بنا</h1>
      <p>يمكنك التواصل معنا عبر البريد الإلكتروني أو الهاتف.</p>
      <ul className="list-unstyled">
        <li>
          <strong>البريد الإلكتروني:</strong> contact@example.com
        </li>
        <li>
          <strong>الهاتف:</strong> +212 600 000 000
        </li>
      </ul>
    </div>
  );
}
