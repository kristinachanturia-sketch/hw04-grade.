// grade.js - grade for a score from 0 to 100
const score = 100
let grade

if (score >= 91) { grade = "A"
}
else if (score >= 81) { grade = "B"
}
else  if (score >= 71) { grade = "C" 
}
else if (score >=61) { grade = "D"
}
else if (score >= 51) { grade = "E"
}
else  { grade = "F"
}
const status = score >= 51 ? "passed" : "not passed"
switch (grade) {
    case "A":
    case "B":
    case "C":
    case "D":
    case "E":
        console.log("passed")
        break
    case "F":
        console.log("not passed")
        break
}
