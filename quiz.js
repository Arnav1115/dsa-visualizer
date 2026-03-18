let q;
function startQuiz(){
    q={q:"Stack is LIFO?",a:true};
    steps=[{visual:"",text:q.q}];
    renderStep();
}
function answerQuiz(a){
    steps=[{visual:"",text:a===q.a?"Correct":"Wrong"}];
    renderStep();
}