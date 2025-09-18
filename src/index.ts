import express, { type Request, type Response } from 'express';

// import validators
import { zStudentPostBody, 
    zStudentPutBody, 
    zStudentDeleteBody } from "./libs/studentValidator.ts"

// import database
import { students, courses } from "./db/db.ts";

const app = express();
const port = 3000;

// middleware
app.use(express.json());    // extract body data as json

app.get('/', (req: Request, res: Response) => {
//  res.send('Hello from Express with TypeScript!');
    res.json({
        name: "dome potikanond",
        program: "CPE",
        courseID: 261207,
        pets: ['dog','cat']
    })
});

// get all students
app.get('/students', (req:Request, res:Response) => {
    const program_name = req.query.program;
    console.log(program_name);

    if (program_name) {
        // if request with 'program' param
        const filtered_students = students.filter( (student) => student.program === program_name);
        res.json(filtered_students);

    } else {
        // if request without 'program' param
        res.json(students)
    }
});

// create new student
app.post("/students", async(req:Request, res:Response) => {
    const body = await req.body;
    // console.log(body);
    const val_result = zStudentPostBody.safeParse(body);

    if (!val_result.success) {
        // if body is invalid
        return res.json({
            ok: false,
            message: "Invalid data format!",
            errors: val_result.error
        });
    }

    const found = students.find( (student) => student.studentId === body.studentId);
    if(found) {
        // if the student is already exists
        return res.json({
            ok: false,
            message: `Student ID ${body.studentId} is already exists.`
        });
    }

    students.push(body);
    return res.json({
        ok: true,
        message: `Student ID ${body.studentId} has beed added.`,
        student: body
    })
});

// update existing student
app.put("/students", async(req:Request, res:Response) => {
    const body = await req.body;
    const val_result = zStudentPutBody.safeParse(body);

    if (!val_result.success) {
        // if body is invalid
        return res.json({
            ok: false,
            message: "Invalid data format!",
            errors: val_result.error
        });
    }

    const foundIndex = students.findIndex( (student) => student.studentId === body.studentId);
    if(foundIndex === -1) {
        // if the student is not found
        return res.json({
            ok: false,
            message: `Student ID ${body.studentId} is not found.`
        });
    }

    // update existing student with new data
    students[foundIndex] = {...students[foundIndex],...body};

    // resturn success result
    return res.json({
        ok: true,
        message: `Student ID ${body.studentId} has beed updated.`,
        student: students[foundIndex]
    });

})

// update existing student
app.delete("/students", async(req:Request, res:Response) => {
    const body = await req.body;
    const val_result = zStudentDeleteBody.safeParse(body);

    if (!val_result.success) {
        // if body is invalid
        return res.json({
            ok: false,
            message: "Invalid data format!",
            errors: val_result.error
        });
    }

    const foundIndex = students.findIndex( (student) => student.studentId === body.studentId);
    if(foundIndex === -1) {
        // if the student is not found
        return res.json({
            ok: false,
            message: `Student ID ${body.studentId} is not found.`
        });
    }

    students.splice(foundIndex,foundIndex+1);

    return res.json({
        ok: true,
        message: `Student ID ${body.studentId} has been deleted.`
    });

});


app.listen(port, () => {
 console.log(`🚀 Server running on http://localhost:${port}`);
});