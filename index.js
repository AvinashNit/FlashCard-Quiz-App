const questions = {
    javascript: [
    {q:"What is DOM?", a:"Document Object Model"},
    {q:"Which keyword declares variable?", a:"let"},
    {q:"Which method selects id?", a:"getElementById"},
    {q:"Which method selects class?", a:"querySelector"},
    {q:"Which keyword for constant?", a:"const"}
    ],
    
    science:[
    {q:"H2O is?", a:"Water"},
    {q:"Earth satellite?", a:"Moon"},
    {q:"Gas we breathe?", a:"Oxygen"},
    {q:"Speed of light unit?", a:"m/s"},
    {q:"Human heart chambers?", a:"4"}
    ],
    
    history:[
    {q:"First President of USA?", a:"George Washington"},
    {q:"Who discovered India route?", a:"Vasco da Gama"},
    {q:"World War 2 ended?", a:"1945"},
    {q:"Taj Mahal built by?", a:"Shah Jahan"},
    {q:"Indian independence year?", a:"1947"}
    ]
    }

    let questions_practise=[];
    let topic="";
    let no_of_questions=0;
    let question_index=0;
    let score=0;
    document.getElementById("start-test").addEventListener("click",handleStartButton);    

    function handleStartButton(){
        topic=document.getElementById("subjects-select").value;
        no_of_questions=document.getElementById("no-of-questions").value;
        questions_practise=[...questions[topic].slice(0,no_of_questions)];
        console.log(questions_practise)
        console.log(topic)
        document.getElementById("page-setup").style.display="none";
        showQuestionBox();
    }
   
function showQuestionBox(){
    document.getElementById("question-box").style.display="block";
    generateShowQuestion();

}

const question_box=document.getElementById("question-box");

function generateShowQuestion(){
    if(question_index<questions_practise.length)
    {
        document.getElementById("questions").innerText=questions_practise[question_index].q;
    }
    if(question_index==questions_practise.length-1){
        document.getElementById("next").style.display="none";
        
    }
    
}
function handleCheck()
{
    if(question_index<questions_practise.length)
    {
        document.getElementById("actual-answer").innerText=questions_practise[question_index].a;
        document.getElementById("actual-answer").style.display="block";
        let user_answer=document.getElementById("user-answer").value;

        document.getElementById("user-answer-text").innerText=user_answer;
        user_answer.toLowerCase()==questions_practise[question_index].a.toLowerCase()?score++:score;
        console.log(score);
        document.getElementById("user-answer-text").style.display="block";
        document.getElementById("user-answer").value="";
        document.getElementById("user-answer").style.display="none";
    }

    question_index++;
    if(question_index==questions_practise.length-1)
    {
        question_index=0;
        document.getElementById("question-box").style.display="none";
        document.getElementById("result").style.display="block";
        document.getElementById("score").innerText=score;
    }
}
document.getElementById("check").addEventListener("click",handleCheck);

document.getElementById("next").addEventListener("click",()=>{
    document.getElementById("actual-answer").style.display="none";
    document.getElementById("user-answer-text").style.display="none";
    document.getElementById("user-answer").style.display="block";
    showQuestionBox();
});