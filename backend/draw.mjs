export const children = ['Marti', 'Noé', 'Eliot', 'Milo', 'Inès', 'Basile'];

function arrangements(recipients = []) {
  const giver = children[recipients.length];
  if (giver === undefined) {
    return [recipients.map((recipient, index) => ({ giver: children[index], recipient }))];
  }
  return children
    .filter(recipient => recipient !== giver && !recipients.includes(recipient))
    .flatMap(recipient => arrangements([...recipients, recipient]));
}

export const possibilities = arrangements();

