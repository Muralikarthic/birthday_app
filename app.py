from flask import Flask, render_template, request, redirect

a = Flask(__name__)

p = "secret"   # change later

@a.route("/", methods=["GET","POST"])
def i():
    if request.method=="POST":
        if request.form["p"]==p:
            return redirect("/welcome")
    return render_template("unlock.html")

@a.route("/welcome")
def w():
    return render_template("welcome.html")

@a.route("/quiz")
def q():
    return render_template("quiz.html")

@a.route("/final")
def f():
    return render_template("final.html")

if __name__=="__main__":
    import os
    a.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))

