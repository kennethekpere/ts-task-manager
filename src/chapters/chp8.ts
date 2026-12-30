export{}
//CLASSES

//Class Methods
class Greeter
{
    //class method
    greet(name:string)
    {
        console.log(`${name},do your stuff`);
    }
};

new Greeter().greet("Miss Frizzle");

//Class constructors are treated like typical class methods with regards to their parameters
class Greet
{
    constructor(message:string)
    {
        console.log(`As i always say:${message}`);
    };
};
new Greet("Take chances ,take mistakes");

////Class Properties///
class FieldTrip//Class is a blueprint for making objects.
{
    destination:string;//Property
    constructor(destination:string)
    {
        this.destination=destination;//left side property,right side parameter.this means the object being created
        console.log(`We are going to ${this.destination}`);

    }
}
new FieldTrip("America");//this makes America to be stored on the object even after the code finish and the parameter disappears.
//Writing new FieldTrip("America") uses the blueprint to build one object, called an instance.

//Function Properties//
class WithMethod
{
    myMethod()
    {

    };
};
console.log(new WithMethod().myMethod===new WithMethod().myMethod);
//
class Withproperty
{
    myProperty=()=>{};
};
console.log(new Withproperty().myProperty===new Withproperty().myProperty);

//
class Withproppara
{
    takesPara=(input:boolean)=>input ? "Yes":"No";
};
const instance=new Withproppara();
console.log(instance.takesPara(true));
console.log(instance.takesPara(false));

//Initialization Checking//
class WithValue
{
    immediate=0;
    later:number;
    maybeUndefined:number|undefined;
    //unused:number;

    constructor()
    {
        this.later=1;
    };
};

////Definitely assigned properties////
class ActivitiesQueue
{
    pending!:string[];//pending property
    initialize(pending:string[])//method
        {
            this.pending=pending;
        }
    next()//method
    {
        return this.pending.pop();
    };
};

const activities= new ActivitiesQueue();
console.log(activities.initialize(["eat","sleep","learn"]));
console.log(activities.next());

//Optional Properties//
class Missing
{
    property?:string;
}

new Missing().property?.length;

//Read-Only Properties//
class Quoeter
{
    readonly text:string;
    constructor(text:string)
    {
        this.text=text;
    };
    //emphazize()
    //{
        //this.text+="!";
    //}
};
const quote=new Quoeter("This is brilliant");

//Classes as Types//
class Teacher
{
    sayHello()
    {
        console.log("Take chances");
    };
};
let teacher:Teacher;
teacher=new Teacher();//it should be assigned only values that are assignable to the
// Teacher class—such as instances of the Teacher class itself:

// Here, withSchoolBus takes in a parameter of type SchoolBus that can be satisfied by any object that happens to have a property of type () => string[]
// such as an instance of the class:
class SchoolBus
{
    getAbilities()
    {
        return ["magic","shapeshifting"];
    };
};

function withSchoolBus(bus:SchoolBus)
{
    console.log(bus.getAbilities());
};

withSchoolBus(new SchoolBus());
withSchoolBus({getAbilities:()=>["Flame"]});

//Classes and Interfaces//
interface Learner
{
    name:string;//property
    study(hours:number):void;//method
};
class Student implements Learner
{
    name:string;//property
    constructor(name:string)
    {
        this.name=name;
    };
    study(hours:number)//method
    {
        for(let i=0;i<hours;i+=1)
        {
            console.log("...Studying");
        };
    };

};
const revealer=new Student("Ken");
revealer.study(10);
console.log(revealer);

//Implementing Multiple Interfaces//
interface Graded
{
    grades:number[];
};
interface Reporter
{
    report:()=>string;
};

class ReportCard implements Graded,Reporter
{
    grades:number[];

    constructor(grades:number[])
    {
        this.grades=grades;
    };

    report()
    {
        return this.grades.join(",");
    };
};

const Reader=new ReportCard([70,24,35,64,57,66]);
console.log(Reader.report());

//Extending a Class//
class Teachers
{
    teach()
    {
        console.log("My teacher");
    };
};

class StudentTeacher extends Teachers
{
    learn()
    {
        console.log("This is your learning");
    };
};

const students=new StudentTeacher();
console.log(students.teach());
console.log(students.learn());

//Extension Assignability//
class Lesson
{
    subject:string;
    constructor(subject:string)
    {
        this.subject=subject//What ever argument passed in the function will be saved in the object class
    };
};

//A super call is super(...) written inside a child class's constructor.
//It runs the parent class's constructor, so the parent's part of the new object gets set up.
class OnlineLesson extends Lesson//derived class
{
    url:string;
    constructor(subject:string,url:string)//Constructors for derived classes must contain a 'super' call
    {
        super(subject);
        this.url=url;
    };
};

let lesson:Lesson;
lesson=new Lesson("Coding");
lesson=new OnlineLesson("coding","orelly.com");

let online:OnlineLesson;
online=new OnlineLesson("coding","Orelly.com");
//online=new Lesson("coding");

//A child can go where a parent is expected, because it has everything the parent has.
//A parent can't go where a child is expected, because it's missing what the child added.
class PastGrades 
{
    grades: number[] = [];
};

class LabeledPast extends PastGrades
{
    label?:string;
};

let subClass:LabeledPast;
subClass=new LabeledPast();
subClass=new PastGrades();

//Overridden Constructors//
//Subclasses without their own constructor implicitly use the constructor from their base class.
//if a subclass does declare its own constructor, then it must call its base class constructor via the super keyword.
//Subclass constructors may declare any parameters regardless of what their base class requires.
class GradeAnnouncer
{
    message:string;
    constructor(grade:number)
    {
        this.message=grade<65 ?"Sorry try next time":"Wow very good";
    };
};

class PassAnnounceer extends GradeAnnouncer
{
    constructor()
    {
        super(100);//passes 100 to the parent grade parameter
    };
};

const ready=new PassAnnounceer();
console.log(ready.message);

//As per JavaScript rules, the constructor of a subclass must call the base constructor before accessing this or super.
class GradesTally
{
    grades:number[]=[];

    addGrades(...grades:number[])//rest parameter which gathers all the arguments into one array. addGrades(90, 95) gives it [90, 95].
        {
            this.grades.push(...grades);//uses the same three dots the other way round, as a spread, to unpack that array and add each grade to the stored list.
            return this.grades.length;
        };
    
} ;

class ContinuedGradeTally extends GradesTally
{
    constructor(previousgrades:number[])
    {
        super();
        this.grades=[...previousgrades];//It unpacks the items of previousGrades and puts them into a brand new array.this.grades stores that new array in the grades property of the object being created.
        console.log("Starting with length",this.grades.length);
    }
};
const tally=new ContinuedGradeTally([23,56]);
console.log(tally.addGrades(45,87));
console.log(tally.grades);

//Overridden Methods//
class GradeCounter
{
    countGrades(grades:string[],letter:string)
    {
        return grades.filter(grade=>grade===letter).length;//takes a function ,keeps only the grades equal to the letter.
    };
};
class FailureCounter extends GradeCounter
{
    countGrades(grades:string[])
    {
        //calls the parent's version of the method with the letter fixed at "F".
        //This is a second use of super: in a constructor it's super(...), and for a method it's super.methodName(...).
        return super.countGrades(grades,"F");
    };
};

const catcher=new FailureCounter()
console.log(catcher.countGrades(["C","B","A","F"]));

//Overridden Properties//
class Assignment
{
    grade?:number;
};
class GradeAssignment extends Assignment
{
    grade:number;
    constructor(grade:number)
    {
        super();
        this.grade=grade;
    };
};
//The rule
//1.A parent-typed variable can hold a parent or a child, but only the parent's properties are usable through it.
//2.A child-typed variable can hold only a child, but both properties are usable.

//Abstract Classes//
//Classes and Methods can be made abstract and the subclasses are expected to implement it.
abstract class School
{
    readonly name:string;
    constructor(name:string)
    {
        this.name=name;
    };
    abstract getStudentsTypes():string[];
    
};

class Preschool extends School
{
    getStudentsTypes()
    {
        return ["preschooler"];
    };
};

let school:School
school=new Preschool("Gamer");
console.log(school.getStudentsTypes());
console.log(school.name);

//Member Visibility//
//public:Allowed to be accessed by anybody, anywhere
//protected:Allowed to be accessed only by the class itself and its subclasses
//private:Allowed to be accessed only by the class itself
//#true private
// Subclass is allowed to access the public and protected members but not private or #trueprivate
class Base
{
    isPublicImplicit=0;
    public isPublicExplicit=1;
    protected isProtected=2;
    private isPrivate=3;
    #truePrivate=4;
};
class SubClass extends Base
{
    examples()
    {
        this.isPublicImplicit;
        this.isPublicExplicit;
        this.isProtected;
    }
};
new SubClass().isPublicImplicit;
new SubClass().isPublicExplicit;

///Static Field Modifiers///
//A static member belongs to the class itself, not to each object made from it.
// You reach it through the class name, not through an instance.
class Question
{
    protected static readonly answer="Bash";
    protected static readonly prompt="What is my favourite word";
    guess(getAnswer:(prompt:string)=>string)
    {
        const answer=getAnswer(Question.prompt);//prompt fills bill
        if(answer===Question.answer)
        {
            console.log("You got it");
        }
        else
        {
            console.log("Try again");
        };
    };
};
new Question().guess(bill=>"Bash");
