function getStudentSummary(student) {
    const { name, age, listMonhoc } = student;

    if (!listMonhoc || listMonhoc.length === 0) {
        return `${name} is ${age} years old and has no scores to summarize.`;
    }

    const totalScore = listMonhoc.reduce((sum, monhoc) => sum + monhoc.score, 0);
    const averageScore = parseFloat((totalScore / listMonhoc.length).toFixed(2));

    let academicRank;
    if (averageScore >= 8.5) {
        academicRank = "Học sinh giỏi";
    } else if (averageScore >= 7) {
        academicRank = "Học sinh khá";
    } else if (averageScore >= 5) {
        academicRank = "Học sinh trung bình";
    } else {
        academicRank = "Học sinh yếu";
    }

    const sortedSubjects = [...listMonhoc].sort((a, b) => b.score - a.score);
    const bestSubject = sortedSubjects[0];
    const weakestSubject = sortedSubjects[sortedSubjects.length - 1];

    return `${name} is ${age} years old.
Average score: ${averageScore} → ${academicRank}
Best subject: ${bestSubject.subject} (${bestSubject.score})
Weakest subject: ${weakestSubject.subject} (${weakestSubject.score})`;
}

const student = {
    name: "Dev",
    age: 20,
    listMonhoc: [
        { subject: "Math", score: 9 },
        { subject: "English", score: 7.5 },
        { subject: "Physics", score: 6 },
        { subject: "Literature", score: 8.5 }
    ]
};

console.log(getStudentSummary(student));