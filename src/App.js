import React, { Component } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TestQuestion from "./components/TestQuestion";
import StartQuiz from "./components/StartQuiz";
import QuizResults from "./components/QuizResults";

export default class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isQuizStarted: false,
            questionNumber: 0,
            userAnswers: [],
            showResults: false,
        };
        this.startQuiz = this.startQuiz.bind(this);
        this.nextQuestion = this.nextQuestion.bind(this);
        this.prevQuestion = this.prevQuestion.bind(this);
        this.stopQuiz = this.stopQuiz.bind(this);
        // this.addAnswer = this.addAnswer.bind(this)
        this.tryAgain = this.tryAgain.bind(this);
    }

    startQuiz() {
        this.setState({ isQuizStarted: true });
    }

    nextQuestion() {
        if (this.state.questionNumber !== this.quiz1.questions.length - 1)
            this.setState({ questionNumber: this.state.questionNumber + 1 });
    }

    prevQuestion() {
        if (this.state.questionNumber > 0)
            this.setState({ questionNumber: this.state.questionNumber - 1 });
    }

    stopQuiz(answers) {
        this.setState({ isQuizStarted: false });
        this.setState({ userAnswers: answers });
        this.setState({ showResults: true });
    }

    tryAgain() {
        this.setState({ showResults: false });
        this.setState({ userAnswers: [] });
        this.setState({ questionNumber: 0 });
        this.setState({ isQuizStarted: false });
        console.log("first");
    }

    quiz1 = {
        quizName: "HTML test",
        quizDescription: "Test your HTML knowledge",
        time: 300,
        questions: [
            {
                questionId: 1,
                questionText: "Which tag is used for styling?",
                answers: ["h1", "style", "script", "input"],
                correctAnswer: "style",
            },
            {
                questionId: 2,
                questionText: "Which tag is used to create a hyperlink?",
                answers: ["a", "link", "href", "nav"],
                correctAnswer: "a",
            },
            {
                questionId: 3,
                questionText: "What does HTML stand for?",
                answers: [
                    "Hyperlinks and Text Markup Language",
                    "Hyper Text Markup Language",
                    "Home Tool Markup Language",
                    "Hyper Tool Multi Language",
                ],
                correctAnswer: "Hyper Text Markup Language",
            },
            {
                questionId: 4,
                questionText: "Which tag is used to display an image?",
                answers: ["img", "image", "picture", "src"],
                correctAnswer: "img",
            },
            {
                questionId: 5,
                questionText: "Which attribute specifies an image source?",
                answers: ["href", "src", "alt", "link"],
                correctAnswer: "src",
            },
        ],
    };

    render() {
        return (
            <>
                <Header />
                <main>
                    {this.state.isQuizStarted ? (
                        <TestQuestion
                            questionId={
                                this.quiz1.questions[this.state.questionNumber]
                                    .questionId
                            }
                            questionText={
                                this.quiz1.questions[this.state.questionNumber]
                                    .questionText
                            }
                            answers={
                                this.quiz1.questions[this.state.questionNumber]
                                    .answers
                            }
                            next={this.nextQuestion}
                            prev={this.prevQuestion}
                            stop={this.stopQuiz}
                            count={this.quiz1.questions.length}
                            time={this.quiz1.time}
                        />
                    ) : this.state.showResults ? (
                        <QuizResults
                            name={this.quiz1.quizName}
                            result={this.state.userAnswers.length}
                            count={this.quiz1.questions.length}
                            tryAgain={this.tryAgain}
                            info={this.quiz1}
                            results={this.state.userAnswers}
                        />
                    ) : (
                        <StartQuiz
                            name={this.quiz1.quizName}
                            description={this.quiz1.quizDescription}
                            startQuiz={this.startQuiz}
                        />
                    )}
                </main>
                <Footer />
            </>
        );
    }
}
