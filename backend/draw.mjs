export const children = ['Basile', 'Milo', 'Marti', 'Eliott', 'Inès', 'Noé'];
export const fixedPairs = children.map((giver, index) => ({
  giver,
  recipient: children[(index + 1) % children.length]
}));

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

