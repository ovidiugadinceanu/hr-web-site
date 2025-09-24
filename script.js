function calculateNetSalary(grossSalary) {
  return (grossSalary * 45) / 100;
}

function sumSalaries(salaries) {
  let sum = 0;
  for (let i = 0; i < salaries.length; i++) {
    sum += salaries[i];
  }
  return sum;
}

function inputToNumber(elementID) {
  let input = document.getElementById(elementID);
  let value = input.value;
  if (isNaN(value)) {
    return 0;
  } else {
    return Number(value);
  }
}

function capitalizeFirstLastName(text1, text2) {
  let up1 = text1.charAt(0).toUpperCase() + text1.slice(1);
  let up2 = text2.charAt(0).toUpperCase() + text2.slice(1);
  return up1 + " " + up2;
}

function sumSubsetSalaries(allSalaries, start, end) {
  let sum = 0;
  for (let i = start - 1; i < end; i++) {
    sum += allSalaries[i];
  }
  return sum;
}

function getHighestSalary(list) {
  //   let max = list.reduce((a, b) => Math.max(a, b), -Infinity);
  //   return max;

  let max = 0;
  for (let i = 0; i <= list.length; i++) {
    if (max < list[i]) {
      max = list[i];
    }
  }
  return max;
}

function getMatchingPersons(employees, find) {
  let results = [];
  for (let i = 0; i < employees.length; i++) {
    if (employees[i].toLowerCase().indexOf(find.toLowerCase()) > -1) {
      results.push(employees[i]);
    }
  }
  return results;

  /*
           OR
  let results = [];
  for (let i = 0; i < employees.length; i++) {
    if (employees[i].toLowerCase().includes(find.toLowerCase())) {
      results.push(employees[i]);
    }
  }
  return results;
  */
}

function isValideNumber(input) {
  if (input.indexOf(".") === input.length - 1) {
    return false;
  }
  if (input.lastIndexOf("+") > 0) {
    return false;
  }
  if (input.lastIndexOf("-") > 0) {
    return false;
  }

  const numbers = "0123456789+-.";
  for (let i = 0; i < input.length; i++) {
    if (numbers.indexOf(input[i]) === -1) {
      return false;
    }
  }
  return true;

  // !!!!RegEx!!!!

  // return /^\s*[+-]?(\d+|\d*\.\d+|\d+\.\d*)([Ee][+-]?\d+)?\s*$/.test(input);
}

function isValideEmail(text) {
  if (text.indexOf("@") === 0) {
    return "Missing username";
  }

  if (text.lastIndexOf(".") === text.length - 1) {
    return "Missing domain after '.'";
  }

  // if (text.indexOf("@") !== text.lastIndexOf("@")) {
  //   return "Can only have 1 '@' symbol";
  // }
  // if(text.indexOf("@")===-1){
  //   return "Missing '@' symbol"
  // }

  // if (text.indexOf(".") === -1) {
  //   return "Missing '.' symbol";
  // }

  let contorAt = 0;
  let contorDot = 0;

  for (let i = 0; i < text.length; i++) {
    if (text[i] === "@") {
      contorAt++;
    }
    if (contorAt === 1) {
      if (text[i] === ".") {
        contorDot++;
      }
    }
  }
  if (contorDot > 1) {
    return "Can only have 1 '.' symbol";
  }

  if (contorAt === 0) {
    return "Missing '@' symbol";
  }

  if (contorAt > 1) {
    return "Can only have 1 '@' symbol";
  }

  if (contorDot === 0) {
    return "Missing '.' symbol";
  }

  if (text.indexOf("@") === text.lastIndexOf(".") - 1) {
    return "Missing domain before '.'";
  }

  return "Valid email";

  /*
  REGEX


  if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(text)) {
    return "Valid email";
  } else if (/^@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(text)) {
    return "Missing username.";
  } else if (/^\w+([\.-@]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(text)) {
    return "Can only have 1 '@' symbol.";
  } else if (/^\w*@*(\.\w{2,3})+$/.test(text)) {
    return "Missing domain name before '.'";
  } else if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.)+$/.test(text)) {
    return "Missing domain after '.'";
  } else if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)+$/.test(text)) {
    return "Missing '.' symbol.";
    } else if (/^\w+([\.-]?\w+)*@\w+([\.-]+)*(\.\w{2,3})+$/.test(text)) {
      return "test";
  }
*/
}

document
  .getElementById("compute-gross-salary")
  .addEventListener("click", (e) => {
    e.preventDefault();

    let salary = inputToNumber("gross-salary");

    const rez = document.getElementById("result-gross-salary");
    rez.innerText = calculateNetSalary(salary);
  });

document.getElementById("compute-number-sum").addEventListener("click", (e) => {
  e.preventDefault();
  let input = [];

  for (let i = 1; i <= 5; i++) {
    input.push(inputToNumber("number-" + i));
  }

  document.getElementById("number-sum").innerText = sumSalaries(input);
});

document
  .getElementById("compute-salary-index")
  .addEventListener("click", (e) => {
    e.preventDefault();
    let from = inputToNumber("index-1");
    let until = inputToNumber("index-2");

    let salaries = [];
    for (let i = 1; i < 11; i++) {
      let row = document.getElementsByTagName("tr")[i];
      let value = row.getElementsByTagName("td")[1];
      value = value.innerText;
      salaries.push(parseInt(value));
    }

    document.getElementById("result-salary-index").innerText =
      sumSubsetSalaries(salaries, Math.min(from, until), Math.max(from, until));
  });

document.getElementById("capitalize").addEventListener("click", (e) => {
  e.preventDefault();

  let text1 = document.getElementById("to-capitalize-1").value;
  let text2 = document.getElementById("to-capitalize-2").value;

  document.getElementById("result-to-capitalize").innerText =
    capitalizeFirstLastName(text1, text2);
});

document
  .getElementById("compute-is-a-number")
  .addEventListener("click", (e) => {
    e.preventDefault();
    let text = document.getElementById("is-a-number").value;
    let rez = document.getElementById("result-is-a-number");

    if (isValideNumber(text)) {
      rez.innerText = "Valid number";
    } else {
      rez.innerText = "Not a number";
    }
  });

document.getElementById("compute-is-email").addEventListener("click", (e) => {
  e.preventDefault();
  let text = document.getElementById("is-email").value;
  let rez = document.getElementById("result-is-email");

  rez.innerText = isValideEmail(text);
});

document.getElementById("compute-find-max").addEventListener("click", (e) => {
  e.preventDefault();
  let list = [];

  for (let i = 1; i < 6; i++) {
    list.push(inputToNumber("find-max-" + i));
  }

  document.getElementById("result-find-max").innerText = getHighestSalary(list);
});

document
  .getElementById("compute-contains-filter")
  .addEventListener("click", (e) => {
    e.preventDefault();

    let list = [];
    let max = document.getElementsByClassName("list-group")[0].children.length;
    for (let i = 0; i < max; i++) {
      list.push(
        document.getElementsByClassName("list-group")[0].children[i].innerText
      );
    }
    let filtered = getMatchingPersons(
      list,
      document.getElementById("contains-filter").value
    );

    let out = "";
    for (let i = 0; i < filtered.length; i++) {
      out += '<li class="list-group-item">' + filtered[i] + "</li>";
    }

    document.getElementById("contains-output").innerHTML = out;
  });
