from flask import Flask, render_template, jsonify, request
import os

app = Flask(__name__)

# Sample data - realistic student grades
students = [
    {"id": 1, "name": "Alex Johnson", "email": "alex.j@university.edu", "math": 88, "science": 92, "literature": 78, "history": 85, "art": 90},
    {"id": 2, "name": "Taylor Smith", "email": "taylor.s@university.edu", "math": 76, "science": 85, "literature": 89, "history": 91, "art": 82},
    {"id": 3, "name": "Jordan Lee", "email": "jordan.l@university.edu", "math": 95, "science": 88, "literature": 84, "history": 79, "art": 93},
    {"id": 4, "name": "Casey Brown", "email": "casey.b@university.edu", "math": 82, "science": 90, "literature": 95, "history": 87, "art": 88},
    {"id": 5, "name": "Riley Davis", "email": "riley.d@university.edu", "math": 70, "science": 75, "literature": 80, "history": 78, "art": 85},
    {"id": 6, "name": "Morgan Wilson", "email": "morgan.w@university.edu", "math": 91, "science": 94, "literature": 87, "history": 90, "art": 92},
    {"id": 7, "name": "Jamie Miller", "email": "jamie.m@university.edu", "math": 85, "science": 82, "literature": 88, "history": 84, "art": 80},
    {"id": 8, "name": "Drew Taylor", "email": "drew.t@university.edu", "math": 78, "science": 80, "literature": 76, "history": 82, "art": 79}
]

# Subjects for the grading table
subjects = ["math", "science", "literature", "history", "art"]

@app.route('/')
def dashboard():
    return render_template('dashboard.html', students=students, subjects=subjects)

@app.route('/api/students', methods=['GET'])
def get_students():
    return jsonify(students)

@app.route('/api/students/<int:student_id>', methods=['PUT'])
def update_student(student_id):
    data = request.get_json()
    for student in students:
        if student['id'] == student_id:
            for subject in subjects:
                if subject in data:
                    student[subject] = data[subject]
            return jsonify(student), 200
    return jsonify({"error": "Student not found"}), 404

@app.route('/api/students/<int:student_id>', methods=['DELETE'])
def delete_student(student_id):
    global students
    students = [student for student in students if student['id'] != student_id]
    return jsonify({"message": "Student deleted"}), 200

@app.route('/api/students', methods=['POST'])
def add_student():
    data = request.get_json()
    new_id = max(student['id'] for student in students) + 1 if students else 1
    new_student = {
        "id": new_id,
        "name": data.get('name', 'New Student'),
        "email": data.get('email', 'new.student@university.edu'),
        "math": data.get('math', 0),
        "science": data.get('science', 0),
        "literature": data.get('literature', 0),
        "history": data.get('history', 0),
        "art": data.get('art', 0)
    }
    students.append(new_student)
    return jsonify(new_student), 201

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 8080)), debug=True)