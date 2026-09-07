from fastapi import FastAPI

from app.routers.verify import router as verify_router


app = FastAPI(
    title="DIGIProof",
    summary="DIGIProof is a document authentication system that analyzes uploaded images and PDFs to determine whether they are authentic or potentially manipulated."
)


router_list=[verify_router]

for router in router_list:
    app.include_router(router=router)

@app.get("/")
def home():
    return {
        "message":"Server is running"
    }