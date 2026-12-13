FROM eclipse-temurin:8-jre
WORKDIR /data
ADD https://github.com/blazegraph/database/releases/download/BLAZEGRAPH_RELEASE_2_1_5/blazegraph.jar /opt/blazegraph/bigdata.jar
EXPOSE 9999
ENTRYPOINT ["java", "-Xmx512m", "-jar", "/opt/blazegraph/bigdata.jar"]
