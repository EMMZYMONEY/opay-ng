const banks = [
  "AAA FINANCE", "AB Microfinance Bank", "ABSU MFB", "ABU MFB", "ABUCOOP MICROFINANCE BANK LIMITED", "ADA MFB",
  "Access Bank", "Accion Microfinance Bank", "Addosser MFB", "ALAT by Wema", "Amju Unique MFB", "Apeks MFB",
  "Arise Bank", "ASO Savings and Loans", "Bowen Microfinance Bank", "Boctrust Microfinance Bank", "Carbon",
  "Chanelle Microfinance Bank", "CitiBank", "Coronation Merchant Bank", "Dot Microfinance Bank", "EcoBank Nigeria",
  "Ekondo Microfinance Bank", "Empire Trust MFB", "Eyowo", "Fairmoney MFB", "Fidelity Bank", "FidFund Microfinance Bank",
  "First Bank", "First City Monument Bank (FCMB)", "FSDH Merchant Bank", "Globus Bank", "GoMoney", "Greenwich Merchant Bank",
  "GTBank", "Hackman Microfinance Bank", "Hasal MFB", "Heritage Bank", "Hope PSBank", "Ibile Microfinance Bank",
  "Infinity MFB", "Jaiz Bank", "Jubilee Life MFB", "Keystone Bank", "Kuda Bank", "LAPO Microfinance Bank",
  "Lotus Bank", "Mainstreet MFB", "Mint Fintech", "Mkobo MFB", "Moniepoint MFB", "Mutual Trust MFB",
  "Nova Merchant Bank", "OPay", "PalmPay", "Parallex Bank", "Parkway ReadyCash", "Paycom", "Paystack MFB",
  "Petra MFB", "Polaris Bank", "PremiumTrust Bank", "Providus Bank", "QuickFund MFB", "Rand Merchant Bank",
  "Refuge MFB", "Rephidim MFB", "Rubies Bank", "Sparkle Microfinance Bank", "Stanbic IBTC Bank", "Standard Chartered Bank",
  "Sterling Bank", "SunTrust Bank", "TAJ Bank", "TCF MFB", "Titan Trust Bank", "Trustfund MFB", "UBA", "Umba MFB",
  "Union Bank", "Unity Bank", "VFD MFB", "Wema Bank", "Zenith Bank", "Zedvance MFB", "Zenith Microfinance", "Solid MFB",
  "Alpha Trust Bank", "Axiom MFB", "Bridge MFB", "CapitalField MFB", "CEMCS MFB", "Covenant MFB", "Credit Afrique MFB",
  "Crescent MFB", "Davodani MFB", "Dele MFB", "EBSU MFB", "Ekiti State MFB", "Eyowo MFB", "FairBank", "Fast MFB",
  "FBNQuest Merchant Bank", "Fina Trust MFB", "Firmus MFB", "Foresight MFB", "Fortis MFB", "Fountain MFB",
  "Gashua MFB", "Gateway MFB", "Grooming MFB", "GTWorld", "Halifax MFB", "High Street MFB", "Ibadan MFB",
  "Ikoyi MFB", "Imperial Homes MFB", "Imo State MFB", "Infinity Trust MFB", "Intellifin MFB", "Itex MFB",
  "Iwo MFB", "Kaduna MFB", "Kadpoly MFB", "Kano MFB", "Katsina MFB", "KBL MFB", "Key MFB", "Lagos Building MFB",
  "Lagos State MFB", "Lagos Trust MFB", "Lakeview MFB", "Lavender MFB", "Legacy MFB", "Legacy Plus MFB",
  "Lift Above Poverty MFB", "Light MFB", "Links MFB", "Linscope MFB", "Livelihood MFB", "Mannabite MFB",
  "Mass MFB", "Mercury MFB", "MFB of Nigeria", "Midland MFB", "Millennium MFB", "MoneyTrust MFB", "Mopel MFB",
  "Moses MFB", "National Bank MFB", "NDIC MFB", "New Prudential Bank", "NewAge MFB", "NextPay MFB", "Nice MFB",
  "NIRSAL MFB", "Noble MFB", "NOG MFB", "Northwest MFB", "NPF Microfinance Bank", "NUBAN MFB", "Numo MFB",
  "Oceanic MFB", "Ogun MFB", "OneBank", "OneFinance MFB", "Orange MFB", "Oriental MFB", "Osun MFB", "Owena MFB",
  "Pace MFB", "Pagatech MFB", "Pan African Bank", "Peace MFB", "Peak MFB", "Peoples Bank", "Pinnacle MFB",
  "Platinum MFB", "Plutus MFB", "Premiere MFB", "Prime Bank", "PrimeTrust MFB", "Prince MFB", "Promise MFB",
  "Proton MFB", "Providence MFB", "QuickCash MFB", "QuickLoan MFB", "Rainbow MFB", "ReadyCash", "Regal MFB",
  "Reliance MFB", "Renew MFB", "Rescue MFB", "Resource MFB", "RichTrust MFB", "Rivers MFB", "Rock MFB",
  "Rosen MFB", "Royale MFB", "SafeTrust MFB", "Safeway MFB", "Sagamu MFB", "Savannah Bank", "Scobal MFB",
  "Secure MFB", "Seda MFB", "Seed MFB", "Shalom MFB", "Shield MFB", "Silver MFB", "SmartCash PSB",
  "SME MFB", "Solar Trust Bank", "Solex MFB", "Southtrust MFB", "Spire MFB", "Spring Bank", "Stallion MFB",
  "Starling MFB", "Sterling OneBank", "Suburban MFB", "Summit MFB", "Supreme MFB", "SureBank", "Swift MFB",
  "Sycamore MFB", "Taj Bank", "Tajco MFB", "Target MFB", "TBL MFB", "Teller MFB", "Tetra MFB", "The Bridge MFB",
  "TouchGold MFB", "TransCorp Bank", "Transworld MFB", "Treasure MFB", "Trident MFB", "Trium MFB", "Trust Alliance MFB",
  "TrustOne MFB", "Tym MFB", "U&C MFB", "UBN MFB", "UFC MFB", "UFUOMA MFB", "UGEP MFB", "Uniben MFB",
  "Unical MFB", "Unilag MFB", "Unimaid MFB", "Union Homes", "Unity MFB", "Universal MFB", "Urban MFB",
  "Value MFB", "VCash MFB", "Veegil Bank", "Venus MFB", "Veritas Bank", "Victory MFB", "Vineyard MFB",
  "Virtue MFB", "Vista MFB", "VIVA MFB", "Waldorf MFB", "WealthTrust MFB", "Winners MFB", "Xcel MFB","Momo PSB","Nombank microfinance", 
  "Xpress MFB", "YabaTech MFB", "Yankari MFB", "Yes MFB", "YouthBank", "Zamfara MFB", "ZedBank", "Zion MFB"
];
function groupBanksAlphabetically(bankList) {
  const grouped = {};
  bankList.forEach(bank => {
    const letter = bank[0].toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(bank);
  });
  return grouped;
}

function populateBanks() {
  const groupedBanks = groupBanksAlphabetically(banks);
  const bankContainer = document.getElementById('bankContainer');
  const letterIndex = document.getElementById('letterIndex');

  bankContainer.innerHTML = "";
  letterIndex.innerHTML = "";

  Object.keys(groupedBanks).sort().forEach(letter => {
    // A–Z index
    const indexDiv = document.createElement("div");
    indexDiv.innerText = letter;
    indexDiv.onclick = () => {
      const section = document.getElementById(`section-${letter}`);
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    letterIndex.appendChild(indexDiv);

    // Grouped section
    const header = document.createElement('div');
    header.id = `section-${letter}`;
    header.className = "fw-bold py-2 bg-light px-2";
    header.innerText = letter;
    bankContainer.appendChild(header);

    groupedBanks[letter].forEach(bank => {
      const div = document.createElement('div');
      div.className = "py-2 border-bottom bank-item px-2";
      div.innerText = bank;
      div.style.cursor = "pointer";
      div.onclick = () => {
        localStorage.setItem('selectedBank', bank);
        window.location.href = 'Opay.html?refresh=' + new Date().getTime(); // prevent cache
      };
      bankContainer.appendChild(div);
    });
  });
}

function searchBanks() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = banks.filter(b => b.toLowerCase().includes(query));
  const grouped = groupBanksAlphabetically(filtered);
  const bankContainer = document.getElementById('bankContainer');
  const letterIndex = document.getElementById("letterIndex");

  bankContainer.innerHTML = "";
if (Object.keys(grouped).length === 0) {
  const empty = document.createElement("div");
  empty.className = "py-2 text-center text-muted";
  empty.innerText = "No matching banks found.";
  bankContainer.appendChild(empty);
  return;
}

  Object.keys(grouped).sort().forEach(letter => {
    const header = document.createElement('div');
    header.className = "fw-bold py-2 bg-light px-2";
    header.innerText = letter;
    bankContainer.appendChild(header);

    grouped[letter].forEach(bank => {
      const div = document.createElement('div');
      div.className = "py-2 border-bottom bank-item px-2";
      div.innerText = bank;
      div.style.cursor = "pointer";
      div.onclick = () => {
        localStorage.setItem('selectedBank', bank);
        window.location.href = 'Opay.html?refresh=' + new Date().getTime();
      };
      bankContainer.appendChild(div);
    });
  });

  letterIndex.style.display = query ? "none" : "block";
}

document.addEventListener("DOMContentLoaded", populateBanks);
