
import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

let employees = [
    {
        id: 1,
        name: "Anil Kumar",
        department: "HR",
        designation: "Manager",
        salary: 55000,
        leavesLeft: 12
    },
    {
        id: 2,
        name: "Pooja Sharma",
        department: "IT",
        designation: "Developer",
        salary: 60000,
        leavesLeft: 8
    },
    {
        id: 3,
        name: "Rahul Verma",
        department: "IT",
        designation: "Tester",
        salary: 45000,
        leavesLeft: 0
    }
];

app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to ABC Company</h1>");
});

app.get("/contact", (req, res) => {
    res.status(200).send(`
        <h1>Contact Us</h1>
        <p>Company: ABC Company</p>
        <p>Address: Ghaziabad, Uttar Pradesh</p>
        <p>Working Hours: 9 AM - 5 PM</p>
    `);
});

app.get("/employees", (req, res) => {
    const department = req.query.department;

    if (department) {
        return res.status(200).json(
            employees.filter(emp =>
                emp.department.toLowerCase() === department.toLowerCase()
            )
        );
    }

    res.status(200).json(employees);
});

app.get("/employees/:id", (req, res) => {
    const id = Number(req.params.id);
    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.status(200).json(employee);
});

app.post("/employees", (req, res) => {
    const { id, name, department, designation, salary, leavesLeft } = req.body;

    if (
        id === undefined || !name || !department || !designation ||
        salary === undefined || leavesLeft === undefined ||
        !Number.isInteger(id) || !Number.isFinite(salary) || salary <= 0
    ) {
        return res.status(400).json({
            message: "Missing fields or invalid salary"
        });
    }

    if (employees.find(emp => emp.id === id)) {
        return res.status(409).json({
            message: "Employee ID already exists"
        });
    }

    const newEmployee = {
        id,
        name,
        department,
        designation,
        salary,
        leavesLeft
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

app.put("/employees/:id", (req, res) => {
    const id = Number(req.params.id);
    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const { id: ignoredId, ...details } = req.body;
    Object.assign(employee, details);

    res.status(200).json({
        message: "Employee updated successfully",
        employee
    });
});

app.delete("/employees/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employees.splice(index, 1);

    res.status(200).json({
        message: "Employee deleted successfully"
    });
});

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
});

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
