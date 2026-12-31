//your JS code here. If required.
const output = document.getElementById("output");
const arr = [1, 2, 3, 4];

function manipulateData(numbers) {
  return new Promise((resolve) => {
	  setTimeout(()=>{
		  resolve(numbers);
	  },3000);
  })
    .then((nums) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const evens = nums.filter((num) => num % 2 === 0);
          output.textContent = evens.join(",");
          resolve(evens);
        }, 1000);
      });
    })
    .then((evens) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const doubled = evens.map((num) => num * 2);
          output.textContent = doubled.join(",");
          resolve(doubled);
        }, 2000);
      });
    });
}

manipulateData(arr);