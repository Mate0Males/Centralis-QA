# Live QA & Production SSH Deployment Runbook (CENT-86 / CENT-166)

Execute via SSH on `centralis-ec2-qa` (`184.194.126.246`) for `test` or `centralis-ec2-prod` (`3.236.1.254`) after promoting `test` into `main`:

```bash
# QA (test)
ssh -i ~/.ssh/labsuser.pem ubuntu@184.194.126.246

# Production (main)
ssh -i ~/.ssh/labsuser.pem ubuntu@3.236.1.254

export DOCKERHUB_USERNAME=bryanflores001
export IMAGE_TAG=prod

docker stop centralis-web 2>/dev/null || true
docker rm centralis-web 2>/dev/null || true

docker compose pull api
docker compose up -d --no-deps --force-recreate postgres chromadb api
docker ps
curl -s http://localhost:8080/actuator/health
```

## AWS Academy Start / Stop Protocol (`us-east-1`)

Both EC2 instances (`i-0125669b67ad21c7a` QA and `i-08cc5815e8a382c8d` Prod) use static Elastic IPs and are kept in `Stopped` state between evaluations to preserve AWS Academy credits:

1. Start the **AWS Academy Learner Lab** and open **EC2 -> Instances** (`us-east-1`).
2. Select `centralis-ec2-qa` and `centralis-ec2-prod` -> **Instance state -> Start instance**.
3. Wait 60–90 seconds for Docker Compose (`restart: unless-stopped`) to automatically restore `postgres`, `chromadb`, and `api`.
