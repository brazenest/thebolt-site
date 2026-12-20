import { describe, it, expect } from 'vitest';
import { composeContact } from './mail-format';

describe('contact email — v1 /api/feedback contact branch, must not drift', () => {
  it('matches the v1 subject shape and body field order', () => {
    const mail = composeContact({
      category: 'Press & PR',
      name: 'Sam Reporter',
      email: 'sam@example.com',
      company: 'The Daily',
      message: 'Interview request for the morning show.',
    });
    expect(mail.subject).toBe('[The BOLT] Press & PR — Sam Reporter');
    expect(mail.text).toBe(
      'Category: Press & PR\n' +
        'Name: Sam Reporter\n' +
        'Email: sam@example.com\n' +
        'Company/Artist: The Daily\n\n' +
        'Interview request for the morning show.\n\n' +
        'Sent from thebolt.stream'
    );
  });
});
