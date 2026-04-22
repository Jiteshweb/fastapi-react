from pydantic import BaseModel

class RoleCreate(BaseModel):
    name: str
    
class PermissionCreate(BaseModel):
    name: str