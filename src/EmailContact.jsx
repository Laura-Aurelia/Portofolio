import React, {useRef, useState} from 'react';

const address = '07laurielle@gmail.com';
const gmailCompose = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(address);

export function EmailContact() {
  const [notice, setNotice] = useState('');
  const field = useRef(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setNotice('Email address copied.');
    } catch {
      field.current.focus();
      field.current.select();
      setNotice('Address selected. Use your device’s Copy command.');
    }
  }
  return <details className="email-contact" onToggle={() => setNotice('')}>
    <summary><small>Email</small><span>{address}</span><b aria-hidden="true">⌄</b></summary>
    <div className="email-actions">
      <a href={gmailCompose} target="_blank" rel="noopener noreferrer">Compose in Gmail ↗</a>
      <a href={'mailto:' + address}>Open email app</a>
      <button type="button" onClick={copy}>Copy address</button>
    </div>
    <input className="email-field" ref={field} aria-label="Recipient email address" value={address} readOnly hidden={!notice.startsWith('Address selected')}/>
    <span className="copy-notice" role="status">{notice}</span>
  </details>;
}
