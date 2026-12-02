const players = [
  { name: 'Louis Farina', country: 'France', emaNumber: '04530013', hasPaid: 'Yes' },
  { name: 'Paul-Arthur Valet', country: 'France', emaNumber: '04990106', hasPaid: 'Yes' },
  { name: 'Alexandre Dauriac', country: 'France', emaNumber: '04530002', hasPaid: 'Yes' },
  { name: 'Julien Fouques', country: 'France', emaNumber: '04160081', hasPaid: 'Yes' },
  { name: 'Pierric Willemet', country: 'France', emaNumber: '04310040', hasPaid: 'Yes' },
  { name: 'Loup Francineau', country: 'France', emaNumber: '04580033', hasPaid: 'Yes' },
  { name: 'Matthias Moyon', country: 'France', emaNumber: '04690010', hasPaid: 'Yes' },
  { name: 'Anthony Barbier', country: 'France', emaNumber: '04690008', hasPaid: 'Yes' },
  { name: 'Selim Tlatli', country: 'France', emaNumber: '04690009', hasPaid: 'Yes' },
  { name: 'Junjie Sun', country: 'Spain', emaNumber: '10990103', hasPaid: 'Yes' },
  { name: 'Mercure Bigot', country: 'France', emaNumber: '04580038', hasPaid: 'Yes' },
  { name: 'Lilian Billod', country: 'France', emaNumber: '04670001', hasPaid: 'Yes' },
  { name: 'Marie-Thérèse Lacaille', country: 'France', emaNumber: '04510004', hasPaid: 'Yes' },
  { name: 'Cécile Blanc', country: 'France', emaNumber: '04320014', hasPaid: 'Yes' },
  { name: 'Karten Zajac', country: 'France', emaNumber: '04530008', hasPaid: 'Yes' },
  { name: 'Maxime Rouvreau', country: 'France', emaNumber: '04160170', hasPaid: 'Yes' },
  { name: 'Niko Zajac', country: 'France', emaNumber: '04530009', hasPaid: 'Yes' },
  { name: 'Sasha Fourmage', country: 'France', emaNumber: '04530015', hasPaid: 'Yes' },
  { name: 'Kevin Chau', country: 'France', emaNumber: '04240014', hasPaid: 'Yes' },
  { name: 'Fabien Francois', country: 'France', emaNumber: '04990118', hasPaid: 'Yes' },
  { name: 'Michał Tkaczyk', country: 'Poland', emaNumber: '19000168', hasPaid: 'Yes' },
  { name: 'Łukasz Grzybowski', country: 'Poland', emaNumber: '19000073', hasPaid: 'Yes' },
  { name: 'Caroline Dupuis', country: 'France', emaNumber: '04580006', hasPaid: 'Yes' },
  { name: 'Miaou Toto', country: 'France', emaNumber: '04040105', hasPaid: 'Yes' },
  { name: 'Julien Delamarche', country: 'France', emaNumber: '04530005', hasPaid: 'Yes' },
  { name: 'Minh Tri Tran', country: 'France', emaNumber: '04320005', hasPaid: 'Yes' },
  { name: 'Chantal Tran', country: 'France', emaNumber: '04320006', hasPaid: 'Yes' },
  { name: 'Ho Ming Chan', country: 'United Kingdom', emaNumber: '11000090', hasPaid: 'Yes' },
  { name: 'Vianney Heimburger', country: 'France', emaNumber: '04670004', hasPaid: 'Yes' },
  { name: 'François Zhao', country: 'France', emaNumber: '04160181', hasPaid: 'Yes' },
  { name: 'Dimitri Gay', country: 'France', emaNumber: '04530045', hasPaid: 'Yes' },
  { name: 'Erwan Sammut', country: 'France', emaNumber: '04530011', hasPaid: 'Yes' },
  { name: 'Sophie Delauche', country: 'Belgium', emaNumber: '002010084', hasPaid: 'Yes' },
  { name: 'Sacha Dunan', country: 'France', emaNumber: '04320030', hasPaid: 'Yes' },
  { name: 'Chao He', country: 'Spain', emaNumber: '10990149', hasPaid: 'Yes' },
  { name: 'Florent Guth', country: 'France', emaNumber: '04530021', hasPaid: 'Yes' },
  { name: 'Kevin Young', country: 'Portugal', emaNumber: '120000017', hasPaid: 'Yes' },
  { name: 'Luke Nicolas', country: 'France', emaNumber: '04570001', hasPaid: 'Yes' },
  { name: 'Silène YU', country: 'France', emaNumber: '04690001', hasPaid: 'Yes' },
  { name: 'Camilla (Yuwen) Pan', country: 'Ireland', emaNumber: '26000025', hasPaid: 'Yes' },
  { name: 'Joey (Zhiyu) Zheng', country: 'Ireland', emaNumber: '26000016', hasPaid: 'Yes' },
  { name: 'Devi Steck', country: 'Switzerland', emaNumber: '16000029', hasPaid: 'Yes' },
  { name: 'Hugues Motte', country: 'France', emaNumber: '04530016', hasPaid: 'Yes' },
  { name: 'Nina Popławska-Lima', country: 'Poland', emaNumber: '19000071', hasPaid: 'No' },
  { name: 'Sergio Matos Lima', country: 'Portugal', emaNumber: '12990014', hasPaid: 'No' },
  { name: 'Dominik Jarno', country: 'Poland', emaNumber: '19000035', hasPaid: 'Yes' },
  { name: 'Caitlin Seltrecht', country: 'France', emaNumber: '04690004', hasPaid: 'Yes' },
  { name: 'Anne Royet', country: 'France', emaNumber: '04090098', hasPaid: 'Yes' },
  { name: 'Guillaume Vincent', country: 'France', emaNumber: '04530026', hasPaid: 'Yes' },
  { name: 'Hoi Hong Chan', country: 'United Kingdom', emaNumber: '11000134', hasPaid: 'Yes' },
  { name: 'Yuta Takayanagi', country: 'Switzerland', emaNumber: '', hasPaid: 'No' },
  { name: 'Wing Hei Lam', country: 'United Kingdom', emaNumber: '10990156', hasPaid: 'No' }

];

const examRefereePlayers = [
    { name: 'Stelena Benes', country: 'France', emaNumber: '04530006', hasPaid: 'Yes' },
    { name: 'Nicolas Baptiste', country: 'France', emaNumber: '04410014', hasPaid: 'No' },
    { name: 'Loup Francineau', country: 'France', emaNumber: '04580033', hasPaid: 'No' },
    { name: 'Matthias Moyon', country: 'France', emaNumber: '04690010', hasPaid: 'No' },
    { name: 'Anthony Barbier', country: 'France', emaNumber: '04690008', hasPaid: 'No' },
    { name: 'Mercure Bigot', country: 'France', emaNumber: '04580038', hasPaid: 'No' },
    { name: 'Lilian Billod', country: 'France', emaNumber: '04670001', hasPaid: 'No' },
    { name: 'Dario Moed', country: 'France', emaNumber: '04530004', hasPaid: 'Yes' },
    { name: 'Sasha Fourmage', country: 'France', emaNumber: '04530015', hasPaid: 'No' },
    { name: 'Guillaume Aubut', country: 'France', emaNumber: '04530003', hasPaid: 'No' },
    { name: 'Kevin Chau', country: 'France', emaNumber: '04240014', hasPaid: 'No' },
    { name: 'Fabien Francois', country: 'France', emaNumber: '04990118', hasPaid: 'No' },
    { name: 'Caroline Dupuis', country: 'France', emaNumber: '04580006', hasPaid: 'No' },
    { name: 'Vianney Heimburger', country: 'France', emaNumber: '04670004', hasPaid: 'No' },
    { name: 'Nathan Chavas', country: 'France', emaNumber: '04530038', hasPaid: 'Yes' },
    { name: 'François Zhao', country: 'France', emaNumber: '04160181', hasPaid: 'No' },
    { name: 'Cameron Hochberg', country: 'France', emaNumber: '04040214', hasPaid: 'No' },
    { name: 'Tomeow Liu', country: 'France', emaNumber: '04160183', hasPaid: 'Yes' },
    { name: 'Caitlin Seltrecht', country: 'France', emaNumber: '04690004', hasPaid: 'No' },
    { name: 'Devi Steck', country: 'Switzerland', emaNumber: '16000029', hasPaid: 'No' },
    { name: 'Qiao Wang', country: 'Germany', emaNumber: '', hasPaid: 'No' },
    { name: 'Zhexi Zhao', country: 'Spain', emaNumber: '10990156', hasPaid: 'No' }

];

function getFlagUrl(country) {
  return country === 'France' ? 'https://flagcdn.com/fr.svg'
    : country === 'Poland' ? 'https://flagcdn.com/pl.svg'
    : country === 'Spain' ? 'https://flagcdn.com/es.svg'
    : country === 'United Kingdom' ? 'https://flagcdn.com/gb.svg'
    : country === 'Belgium' ? 'https://flagcdn.com/be.svg'
    : country === 'Germany' ? 'https://flagcdn.com/de.svg'
    : country === 'Portugal' ? 'https://flagcdn.com/pt.svg'
    : country === 'Ireland' ? 'https://flagcdn.com/ie.svg'
    : country === 'Switzerland' ? 'https://flagcdn.com/ch.svg'
    : country === 'Netherlands' ? 'https://flagcdn.com/nl.svg'
    : '';
}

function renderTableRows(lang = 'en') {
  const registered = players.slice(0, 52);
  const waiting = players.slice(52);

  let rows = '';
  registered.forEach((player, index) => {
    const paidText = lang === 'fr'
      ? (player.hasPaid === 'Yes' ? 'Oui' : 'Non')
      : player.hasPaid;
    const paidColor = player.hasPaid === 'Yes' ? 'green' : 'red';
    rows += '<tr>';
    rows += '<td>' + (index + 1) + '</td>';
    rows += '<td>' + player.name + '</td>';
    rows += '<td class="flag-cell"><img src="' + getFlagUrl(player.country) + '" alt="' + player.country + '" style="width:24px;height:16px;"></td>';
    rows += '<td style="text-align: right">' + player.emaNumber + '</td>';
    rows += '<td class="fee-paid" style="color: ' + paidColor + ';">' + paidText + '</td>';
    rows += '</tr>';
  });

  document.getElementById('60-body').innerHTML = rows;
  renderWaitRowsFromArray(waiting, lang);
}

function renderWaitRows(lang) {
  if (typeof lang === 'undefined' || lang === null) {
    lang = (document.documentElement.lang || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }

  const waiting = players.slice(52);
  renderWaitRowsFromArray(waiting, lang);
}

function renderWaitRowsFromArray(waitingArray, lang = 'en') {
  let rows = '';
  waitingArray.forEach(player => {
    const paidText = lang === 'fr' ? 'Non' : 'No';
    rows += '<tr>';
    rows += '<td class="row-num" style="color:#999;text-align:center;">-</td>';
    rows += '<td>' + player.name + '</td>';
    rows += '<td class="flag-cell"><img src="' + getFlagUrl(player.country) + '" alt="' + player.country + '" style="width:24px;height:16px;"></td>';
    rows += '<td style="text-align: right">' + player.emaNumber + '</td>';
    rows += '<td class="fee-paid" style="color: red;">' + paidText + '</td>';
    rows += '</tr>';
  });
  document.getElementById('wait-body').innerHTML = rows;
}

function renderExamRefereeRows(lang = 'en') {
  let rows = '';
  examRefereePlayers.forEach((player, index) => {
    const paidText = lang === 'fr'
      ? (player.hasPaid === 'Yes' ? 'Oui' : 'Non')
      : player.hasPaid;
    const paidColor = player.hasPaid === 'No' ? 'green' : 'red';
    rows += '<tr>';
    rows += '<td>' + (index + 1) + '</td>';
    rows += '<td>' + player.name + '</td>';
    rows += '<td class="flag-cell"><img src="' + getFlagUrl(player.country) + '" alt="' + player.country + '" style="width:24px;height:16px;"></td>';
    rows += '<td style="text-align: right">' + player.emaNumber + '</td>';
    rows += '<td class="fee-paid" style="color: ' + paidColor + ';">' + paidText + '</td>';
    rows += '</tr>';
  });
  document.getElementById('exam-referee-body').innerHTML = rows;
}