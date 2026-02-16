import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Trash2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";

const quotes = [
  "You are stronger than you think 💖",
  "You’re doing amazing sweetie 🐰",
  "One task at a time, you got this 🌸",
  "Proud of you always ✨",
  "Another win for my superstar 🎉"
];

const notificationMessages = [
  "🐰 Hey love! Time to check your tasks 💕",
  "🌸 Small reminder from Remember Rabbit!",
  "🥕 Hop hop! Don’t forget your plans today!",
  "✨ You’re capable of amazing things!",
  "💖 Gentle reminder: You got this!"
];

const categoryColors = {
  Work: "bg-blue-500",
  Personal: "bg-pink-500",
  Health: "bg-green-500",
  Other: "bg-yellow-500"
};

export default function RememberRabbitApp() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [category, setCategory] = useState("Work");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [quote, setQuote] = useState("");
  const [notificationsSent, setNotificationsSent] = useState(0);

  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (!("Notification" in window)) return;
    if (notificationsSent >= 5) return;

    const interval = setInterval(() => {
      if (Notification.permission === "granted") {
        const message =
          notificationMessages[
            Math.floor(Math.random() * notificationMessages.length)
          ];
        new Notification("🐰 Remember Rabbit", { body: message });
        setNotificationsSent((prev) => prev + 1);
      }
    }, 1000 * 60 * 60 * 3);

    return () => clearInterval(interval);
  }, [notificationsSent]);

  const handleLogin = () => {
    if (password === "carrot") {
      setLoggedIn(true);
    } else {
      alert("Wrong password! Try again 🥕");
    }
  };

  const addTask = () => {
    if (taskInput.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: taskInput,
      completed: false,
      date: selectedDate.toDateString(),
      category
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  const completeTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: true } : task
    );
    const completedTask = tasks.find((task) => task.id === id);

    setTasks(updatedTasks);
    if (completedTask) setHistory([...history, completedTask]);
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const deleteHistoryItem = (id) => {
    setHistory(history.filter((item) => item.id !== id));
  };

  const getDotsForDate = (date) => {
    const dayTasks = tasks.filter(
      (task) => task.date === date.toDateString()
    );

    const uniqueCategories = [...new Set(dayTasks.map((t) => t.category))];

    return (
      <div className="flex gap-1 mt-1">
        {uniqueCategories.map((cat) => (
          <span
            key={cat}
            className={`w-2 h-2 rounded-full ${categoryColors[cat]}`}
          />
        ))}
      </div>
    );
  };

  if (!loggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-pink-200">
        <Card className="p-6 rounded-2xl shadow-xl bg-yellow-100">
          <CardContent className="space-y-4 text-center">
            <h1 className="text-2xl font-bold">🐰 REMEMBER RABBIT</h1>
            <div className="text-5xl animate-bounce">🐰</div>
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button className="w-full" onClick={handleLogin}>
              Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-200 via-yellow-200 to-green-200 p-6">
      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="text-4xl font-bold text-center mb-6"
      >
        🐰 REMEMBER RABBIT
      </motion.h1>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow-lg bg-white">
          <CardContent className="p-4 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <CalendarIcon /> Plan Your Tasks
            </h2>

            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-xl border bg-pink-50"
              components={{
                DayContent: ({ date }) => (
                  <div className="flex flex-col items-center">
                    <span>{date.getDate()}</span>
                    {getDotsForDate(date)}
                  </div>
                )
              }}
            />

            <div className="flex gap-2">
              <Input
                placeholder="Add a new task..."
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border px-2"
              >
                <option>Work</option>
                <option>Personal</option>
                <option>Health</option>
                <option>Other</option>
              </select>

              <Button onClick={addTask}>Add</Button>
            </div>

            {tasks
              .filter((task) => task.date === selectedDate.toDateString())
              .map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-between bg-gray-50 p-2 rounded-xl"
                >
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => completeTask(task.id)}
                    />
                    <span
                      className={task.completed ? "line-through text-gray-400" : ""}
                    >
                      {task.text}
                    </span>
                  </div>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </motion.div>
              ))}

            {quote && (
              <div className="text-green-600 font-semibold text-center">
                🐰 {quote}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-lg bg-purple-100 relative">
          <CardContent className="p-4 space-y-4">
            <div className="absolute top-4 right-4">
              <Button size="sm" onClick={() => setShowHistory(!showHistory)}>
                {showHistory ? "Hide" : "History"}
              </Button>
            </div>

            {showHistory && (
              <div className="space-y-2 mt-8">
                <h2 className="text-xl font-semibold">📜 Completed</h2>
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center bg-white p-2 rounded-xl"
                  >
                    <span className="text-sm">✅ {item.text}</span>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteHistoryItem(item.id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                ))}
                <div className="text-center text-5xl animate-bounce">🐇</div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
