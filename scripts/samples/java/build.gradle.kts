plugins { java }
tasks.compileJava { options.release = 21 }
// stands in for Spring Boot's task of the same name
tasks.register("bootJar") { dependsOn(tasks.jar) }
tasks.jar { manifest { attributes("Main-Class" to "Main") } }
