// Opens the contact dialog from anywhere on the site. `need` preselects what the visitor wants built.
export const openContact = (need?: string) =>
    window.dispatchEvent(new CustomEvent('open-contact', { detail: need }));

export const NEEDS = ['A website', 'A web app', 'A mobile app', 'Something else'];
