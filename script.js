const regexPattern = document.getElementById("pattern");
const stringToTest = document.getElementById("test-string");
const testButton = document.getElementById("test-btn");
const testResult = document.getElementById("result");
const caseInsensitiveFlag = document.getElementById("i");
const globalFlag = document.getElementById("g");

function getFlags() {
  if (caseInsensitiveFlag.checked && globalFlag.checked) {
    return "ig";
  } else if (caseInsensitiveFlag.checked || globalFlag.checked) {
    return caseInsensitiveFlag.checked ? "i" : "g";
  }
  return "";
}

testButton.addEventListener("click", displayTestResults);

function displayTestResults() {
  const regEx = new RegExp(regexPattern.value, getFlags());
  
  const matches = stringToTest.textContent.match(regEx);
  testResult.textContent = matches ? matches.join(", ") : "no match";
  
  const highlighted = stringToTest.textContent.replace(regEx, (match) => {
    return `<span class="highlight">${match}</span>`;
  });
  stringToTest.innerHTML = highlighted;
}