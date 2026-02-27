-- Enable Row Level Security
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "HomeAudit" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "UserProgress" ENABLE ROW LEVEL SECURITY;

-- User Policies: Each user can only access their own profile
CREATE POLICY "Users can only see their own profile"
ON "User"
FOR ALL
USING (auth.uid() = id);

-- HomeAudit Policies: Each user can only access their own audits
CREATE POLICY "Users can only see their own audits"
ON "HomeAudit"
FOR ALL
USING (auth.uid() = user_id);

-- UserProgress Policies: Each user can only access their own roadmap progress
CREATE POLICY "Users can only see their own progress"
ON "UserProgress"
FOR ALL
USING (auth.uid() = user_id);
